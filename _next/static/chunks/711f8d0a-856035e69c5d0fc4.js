"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[139],{9450:function(e,t,r){r.d(t,{B:function(){return uf},C:function(){return tT},D:function(){return uC},F:function(){return tE},I:function(){return nL},K:function(){return n2},M:function(){return um},N:function(){return uA},P:function(){return ts},Q:function(){return nk},S:function(){return uI},T:function(){return Z},Y:function(){return K},_:function(){return r1},a:function(){return r6},a5:function(){return up},a6:function(){return tQ},a7:function(){return eO},a8:function(){return em},a9:function(){return ty},aL:function(){return nP},aV:function(){return ub},aa:function(){return tK},ab:function(){return F},ac:function(){return X},ad:function(){return uv},ae:function(){return T},am:function(){return p},av:function(){return er},b:function(){return ev},b0:function(){return n7},c:function(){return tH},d:function(){return ux},e:function(){return tZ},f:function(){return O},g:function(){return nY},h:function(){return tX},i:function(){return tL},j:function(){return tY},k:function(){return tJ},l:function(){return nG},m:function(){return uw},n:function(){return nj},o:function(){return rQ},p:function(){return nH},q:function(){return nW},s:function(){return J},t:function(){return P},u:function(){return uS},v:function(){return nO},x:function(){return uN}});var n,s,i,a,o=r(862),u=r(9074),l=r(6552),c=r(3693),h=r(4575),d=r(7120),m=r(6300).Buffer;r(357);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let f="12.19.0";function p(e){f=e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let g=new c.Yd("@firebase/firestore");function y(){return g.logLevel}function w(e,...t){if(g.logLevel<=c.in.DEBUG){let r=t.map(E);g.debug(`Firestore (${f}): ${e}`,...r)}}function v(e,...t){if(g.logLevel<=c.in.ERROR){let r=t.map(E);g.error(`Firestore (${f}): ${e}`,...r)}}function _(e,...t){if(g.logLevel<=c.in.WARN){let r=t.map(E);g.warn(`Firestore (${f}): ${e}`,...r)}}function E(e){if("string"==typeof e)return e;try{return JSON.stringify(e)}catch(t){return e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function T(e,t,r){let n="Unexpected state";"string"==typeof t?n=t:r=t,x(e,n,r)}function x(e,t,r){let n=`FIRESTORE (${f}) INTERNAL ASSERTION FAILED: ${t} (ID: ${e.toString(16)})`;if(void 0!==r)try{n+=" CONTEXT: "+JSON.stringify(r)}catch(e){n+=" CONTEXT: "+r}throw v(n),Error(n)}function b(e,t,r,n){let s="Unexpected state";"string"==typeof r?s=r:n=r,e||x(t,s,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N{static newId(){let e=62*Math.floor(256/62),t="";for(;t.length<20;){let r=/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function(e){let t="undefined"!=typeof self&&(self.crypto||self.msCrypto),r=new Uint8Array(40);if(t&&"function"==typeof t.getRandomValues)t.getRandomValues(r);else for(let e=0;e<40;e++)r[e]=Math.floor(256*Math.random());return r}(0);for(let n=0;n<r.length;++n)t.length<20&&r[n]<e&&(t+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(r[n]%62))}return t}}function S(e,t){return e<t?-1:e>t?1:0}function I(e,t){let r=Math.min(e.length,t.length);for(let n=0;n<r;n++){let r=e.charAt(n),s=t.charAt(n);if(r!==s)return C(r)===C(s)?S(r,s):C(r)?1:-1}return S(e.length,t.length)}function C(e){let t=e.charCodeAt(0);return t>=55296&&t<=57343}function V(e,t,r){return e.length===t.length&&e.every((e,n)=>r(e,t[n]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A{constructor(e,t){this.comparator=e,this.root=t||k.EMPTY}insert(e,t){return new A(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,k.BLACK,null,null))}remove(e){return new A(this.comparator,this.root.remove(e,this.comparator).copy(null,null,k.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(0===r)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let n=this.comparator(e,r.key);if(0===n)return t+r.left.size;n<0?r=r.left:(t+=r.left.size+1,r=r.right)}return -1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new D(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new D(this.root,e,this.comparator,!1)}getReverseIterator(){return new D(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new D(this.root,e,this.comparator,!0)}}class D{constructor(e,t,r,n){this.isReverse=n,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&n&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(0===s){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(0===this.nodeStack.length)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class k{constructor(e,t,r,n,s){this.key=e,this.value=t,this.color=null!=r?r:k.RED,this.left=null!=n?n:k.EMPTY,this.right=null!=s?s:k.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,n,s){return new k(null!=e?e:this.key,null!=t?t:this.value,null!=r?r:this.color,null!=n?n:this.left,null!=s?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let n=this,s=r(e,n.key);return(n=s<0?n.copy(null,null,null,n.left.insert(e,t,r),null):0===s?n.copy(null,t,null,null,null):n.copy(null,null,null,null,n.right.insert(e,t,r))).fixUp()}removeMin(){if(this.left.isEmpty())return k.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),(e=e.copy(null,null,null,e.left.removeMin(),null)).fixUp()}remove(e,t){let r,n=this;if(0>t(e,n.key))n.left.isEmpty()||n.left.isRed()||n.left.left.isRed()||(n=n.moveRedLeft()),n=n.copy(null,null,null,n.left.remove(e,t),null);else{if(n.left.isRed()&&(n=n.rotateRight()),n.right.isEmpty()||n.right.isRed()||n.right.left.isRed()||(n=n.moveRedRight()),0===t(e,n.key)){if(n.right.isEmpty())return k.EMPTY;r=n.right.min(),n=n.copy(r.key,r.value,null,null,n.right.removeMin())}n=n.copy(null,null,null,null,n.right.remove(e,t))}return n.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=(e=(e=e.copy(null,null,null,null,e.right.rotateRight())).rotateLeft()).colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=(e=e.rotateRight()).colorFlip()),e}rotateLeft(){let e=this.copy(null,null,k.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,k.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){return Math.pow(2,this.check())<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw T(43730,{key:this.key,value:this.value});if(this.right.isRed())throw T(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw T(27949);return e+(this.isRed()?0:1)}}k.EMPTY=null,k.RED=!0,k.BLACK=!1,k.EMPTY=new class{constructor(){this.size=0}get key(){throw T(57766)}get value(){throw T(16141)}get color(){throw T(16727)}get left(){throw T(29726)}get right(){throw T(36894)}copy(e,t,r,n,s){return this}insert(e,t,r){return new k(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L{constructor(e){this.comparator=e,this.data=new A(this.comparator)}has(e){return null!==this.data.get(e)}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let n=r.getNext();if(this.comparator(n.key,e[1])>=0)return;t(n.key)}}forEachWhile(e,t){let r;for(r=void 0!==t?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new R(this.data.getIterator())}getIteratorFrom(e){return new R(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(e=>{t=t.add(e)}),t}isEqual(e){if(!(e instanceof L)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let e=t.getNext().key,n=r.getNext().key;if(0!==this.comparator(e,n))return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new L(this.comparator);return t.data=e,t}}class R{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class O extends u.ZR{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let U="__name__";class M{constructor(e,t,r){void 0===t?t=0:t>e.length&&T(637,{offset:t,range:e.length}),void 0===r?r=e.length-t:r>e.length-t&&T(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return 0===M.comparator(this,e)}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof M?e.forEach(e=>{t.push(e)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=void 0===e?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return 0===this.length}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let n=0;n<r;n++){let r=M.compareSegments(e.get(n),t.get(n));if(0!==r)return r}return S(e.length,t.length)}static compareSegments(e,t){let r=M.isNumericId(e),n=M.isNumericId(t);return r&&!n?-1:!r&&n?1:r&&n?M.extractNumericId(e).compare(M.extractNumericId(t)):I(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return l.z8.fromString(e.substring(4,e.length-2))}}class F extends M{construct(e,t,r){return new F(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new O(P.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(e=>e.length>0))}return new F(t)}static emptyPath(){return new F([])}}let B=/^[_a-zA-Z][_a-zA-Z0-9]*$/,q=class e extends M{construct(t,r,n){return new e(t,r,n)}static isValidIdentifier(e){return B.test(e)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),e.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return 1===this.length&&this.get(0)===U}static keyField(){return new e([U])}static fromServerFormat(t){let r=[],n="",s=0,i=()=>{if(0===n.length)throw new O(P.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);r.push(n),n=""},a=!1;for(;s<t.length;){let e=t[s];if("\\"===e){if(s+1===t.length)throw new O(P.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let e=t[s+1];if("\\"!==e&&"."!==e&&"`"!==e)throw new O(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);n+=e,s+=2}else"`"===e?a=!a:"."!==e||a?n+=e:i(),s++}if(i(),a)throw new O(P.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new e(r)}static emptyPath(){return new e([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${constructor(e){this.fields=e,e.sort(q.comparator)}static empty(){return new $([])}unionWith(e){let t=new L(q.comparator);for(let e of this.fields)t=t.add(e);for(let r of e)t=t.add(r);return new $(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return V(this.fields,e.fields,(e,t)=>e.isEqual(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z(e){let t=0;for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t++;return t}function G(e,t){for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t(r,e[r])}function j(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K{constructor(e){this.path=e}static fromPath(e){return new K(F.fromString(e))}static fromName(e){return new K(F.fromString(e).popFirst(5))}static empty(){return new K(F.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return null!==e&&0===F.comparator(this.path,e.path)}toString(){return this.path.toString()}static comparator(e,t){return F.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new K(new F(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q(e,t,r){if(!r)throw new O(P.INVALID_ARGUMENT,`Function ${e}() cannot be called with an empty ${t}.`)}function W(e){if(!K.isDocumentKey(e))throw new O(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)}function H(e){if(K.isDocumentKey(e))throw new O(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)}function Y(e){return"object"==typeof e&&null!==e&&(Object.getPrototypeOf(e)===Object.prototype||null===Object.getPrototypeOf(e))}function X(e){if(void 0===e)return"undefined";if(null===e)return"null";if("string"==typeof e)return e.length>20&&(e=`${e.substring(0,20)}...`),JSON.stringify(e);if("number"==typeof e||"boolean"==typeof e)return""+e;if("object"==typeof e){if(e instanceof Array)return"an array";{var t;let r=(t=e).constructor?t.constructor.name:null;return r?`a custom ${r} object`:"an object"}}return"function"==typeof e?"a function":T(12329,{type:typeof e})}function J(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new O(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let r=X(e);throw new O(P.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${r}`)}}return e}function Z(e,t){if(t<=0)throw new O(P.INVALID_ARGUMENT,`Function ${e}() requires a positive number, but it was: ${t}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ee(e,t){let r={typeString:e};return t&&(r.value=t),r}function et(e,t){let r;if(!Y(e))throw new O(P.INVALID_ARGUMENT,"JSON must be an object");for(let n in t)if(t[n]){let s=t[n].typeString,i="value"in t[n]?{value:t[n].value}:void 0;if(!(n in e)){r=`JSON missing required field: '${n}'`;break}let a=e[n];if(s&&typeof a!==s){r=`JSON field '${n}' must be a ${s}.`;break}if(void 0!==i&&a!==i.value){r=`Expected '${n}' field to equal '${i.value}'`;break}}if(r)throw new O(P.INVALID_ARGUMENT,r);return!0}class er{static now(){return er.fromMillis(Date.now())}static fromDate(e){return er.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3);return new er(t,Math.floor((e-1e3*t)*1e6))}static fromInstant(e){if(!e||"bigint"!=typeof e.t)throw new O(P.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return er._fromEpochNanoseconds(e.t)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let n=e%1000000000n;0n===n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(n+1000000000n))}return new er(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0||t>=1e9)throw new O(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800||e>=253402300800)throw new O(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}toInstant(){if("undefined"==typeof Temporal||!Temporal.Instant)throw new O(P.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?S(this.nanoseconds,e.nanoseconds):S(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:er._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(et(e,er._jsonSchema))return new er(e.seconds,e.nanoseconds)}valueOf(){return String(this.seconds- -62135596800).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}er._jsonSchemaVersion="firestore/timestamp/1.0",er._jsonSchema={type:ee("string",er._jsonSchemaVersion),seconds:ee("number"),nanoseconds:ee("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es{constructor(e){this.binaryString=e}static fromBase64String(e){return new es(function(e){try{return atob(e)}catch(e){throw"undefined"!=typeof DOMException&&e instanceof DOMException?new en("Invalid base64 string: "+e):e}}(e))}static fromUint8Array(e){return new es(function(e){let t="";for(let r=0;r<e.length;++r)t+=String.fromCharCode(e[r]);return t}(e))}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return btoa(this.binaryString)}toUint8Array(){return function(e){let t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);return t}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return S(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}es.EMPTY_BYTE_STRING=new es("");let ei=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ea(e){if(b(!!e,39018),"string"==typeof e){let t=0,r=ei.exec(e);if(b(!!r,46558,{timestamp:e}),r[1]){let e=r[1];t=Number(e=(e+"000000000").substr(0,9))}return{seconds:Math.floor(new Date(e).getTime()/1e3),nanos:t}}return{seconds:eo(e.seconds),nanos:eo(e.nanos)}}function eo(e){return"number"==typeof e?e:"string"==typeof e?Number(e):0}function eu(e){return"string"==typeof e?es.fromBase64String(e):es.fromUint8Array(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let el="server_timestamp",ec="__type__",eh="__previous_value__",ed="__local_write_time__";function em(e){return(e?.mapValue?.fields||{})[ec]?.stringValue===el}function ef(e){let t=e.mapValue.fields[eh];return em(t)?ef(t):t}function ep(e){let t=ea(e.mapValue.fields[ed].timestampValue);return new er(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eg{constructor(e,t,r,n,s,i,a,o,u,l,c,h,d){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=n,this.ssl=s,this.forceLongPolling=i,this.autoDetectLongPolling=a,this.longPollingOptions=o,this.useFetchStreams=u,this.isUsingEmulator=l,this.apiKey=c,this._customHeaders=h,this.grpcFlowControlWindow=d}}let ey="(default)";class ew{constructor(e,t){this.projectId=e,this.database=t||ey}static empty(){return new ew("","")}get isDefaultDatabase(){return this.database===ey}isEqual(e){return e instanceof ew&&e.projectId===this.projectId&&e.database===this.database}}function ev(e,t){if(!Object.prototype.hasOwnProperty.apply(e.options,["projectId"]))throw new O(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ew(e.options.projectId,t)}function e_(e){return 0===e&&1/e==-1/0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let eE="__type__",eT="__max__",ex={mapValue:{fields:{__type__:{stringValue:eT}}}},eb="__vector__",eN="value",eS={nullValue:"NULL_VALUE"},eI={booleanValue:!0},eC={booleanValue:!1};function eV(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?em(e)?4:eQ(e)?9007199254740991:eG(e)?10:11:T(28295,{value:e})}function eA(e,t,r){if(e===t)return!0;let n=eV(e);if(n!==eV(t))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return ep(e).isEqual(ep(t));case 3:return function(e,t){if("string"==typeof e.timestampValue&&"string"==typeof t.timestampValue&&e.timestampValue.length===t.timestampValue.length)return e.timestampValue===t.timestampValue;let r=ea(e.timestampValue),n=ea(t.timestampValue);return r.seconds===n.seconds&&r.nanos===n.nanos}(e,t);case 5:return e.stringValue===t.stringValue;case 6:return eu(e.bytesValue).isEqual(eu(t.bytesValue));case 7:return e.referenceValue===t.referenceValue;case 8:return eo(e.geoPointValue.latitude)===eo(t.geoPointValue.latitude)&&eo(e.geoPointValue.longitude)===eo(t.geoPointValue.longitude);case 2:return function(e,t,r){let n,s;if("integerValue"in e&&"integerValue"in t)return eo(e.integerValue)===eo(t.integerValue);if("doubleValue"in e&&"doubleValue"in t)n=eo(e.doubleValue),s=eo(t.doubleValue);else{if(!r?.i)return!1;n=eo(e.integerValue??e.doubleValue),s=eo(t.integerValue??t.doubleValue)}return n===s?!!r?.o||e_(n)===e_(s):!!(void 0===r||r.u)&&isNaN(n)&&isNaN(s)}(e,t,r);case 9:return V(e.arrayValue.values||[],t.arrayValue.values||[],(e,t)=>eA(e,t,r));case 10:case 11:return function(e,t,r){let n=e.mapValue.fields||{},s=t.mapValue.fields||{};if(z(n)!==z(s))return!1;for(let e in n)if(n.hasOwnProperty(e)&&(void 0===s[e]||!eA(n[e],s[e],r)))return!1;return!0}(e,t,r);default:return T(52216,{left:e})}}function eD(e,t){return void 0!==(e.values||[]).find(e=>eA(e,t))}function ek(e,t){if(e===t)return 0;let r=eV(e),n=eV(t);if(r!==n)return S(r,n);switch(r){case 0:case 9007199254740991:return 0;case 1:return S(e.booleanValue,t.booleanValue);case 2:return function(e,t){let r=eo(e.integerValue||e.doubleValue),n=eo(t.integerValue||t.doubleValue);return r<n?-1:r>n?1:r===n?0:isNaN(r)?isNaN(n)?0:-1:1}(e,t);case 3:return eL(e.timestampValue,t.timestampValue);case 4:return eL(ep(e),ep(t));case 5:return I(e.stringValue,t.stringValue);case 6:return function(e,t){let r=eu(e),n=eu(t);return r.compareTo(n)}(e.bytesValue,t.bytesValue);case 7:return function(e,t){let r=e.split("/"),n=t.split("/");for(let e=0;e<r.length&&e<n.length;e++){let t=S(r[e],n[e]);if(0!==t)return t}return S(r.length,n.length)}(e.referenceValue,t.referenceValue);case 8:return function(e,t){let r=S(eo(e.latitude),eo(t.latitude));return 0!==r?r:S(eo(e.longitude),eo(t.longitude))}(e.geoPointValue,t.geoPointValue);case 9:return eR(e.arrayValue,t.arrayValue);case 10:return function(e,t){let r=e.fields||{},n=t.fields||{},s=r[eN]?.arrayValue,i=n[eN]?.arrayValue,a=S(s?.values?.length||0,i?.values?.length||0);return 0!==a?a:eR(s,i)}(e.mapValue,t.mapValue);case 11:return function(e,t){if(e===ex.mapValue&&t===ex.mapValue)return 0;if(e===ex.mapValue)return 1;if(t===ex.mapValue)return -1;let r=e.fields||{},n=Object.keys(r),s=t.fields||{},i=Object.keys(s);n.sort(),i.sort();for(let e=0;e<n.length&&e<i.length;++e){let t=I(n[e],i[e]);if(0!==t)return t;let a=ek(r[n[e]],s[i[e]]);if(0!==a)return a}return S(n.length,i.length)}(e.mapValue,t.mapValue);default:throw T(23264,{l:r})}}function eL(e,t){if("string"==typeof e&&"string"==typeof t&&e.length===t.length)return S(e,t);let r=ea(e),n=ea(t),s=S(r.seconds,n.seconds);return 0!==s?s:S(r.nanos,n.nanos)}function eR(e,t){let r=e.values||[],n=t.values||[];for(let e=0;e<r.length&&e<n.length;++e){let t=ek(r[e],n[e]);if(void 0!==t&&0!==t)return t}return S(r.length,n.length)}function eP(e){var t,r;return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?function(e){let t=ea(e);return`time(${t.seconds},${t.nanos})`}(e.timestampValue):"stringValue"in e?e.stringValue:"bytesValue"in e?eu(e.bytesValue).toBase64():"referenceValue"in e?(t=e.referenceValue,K.fromName(t).toString()):"geoPointValue"in e?(r=e.geoPointValue,`geo(${r.latitude},${r.longitude})`):"arrayValue"in e?function(e){let t="[",r=!0;for(let n of e.values||[])r?r=!1:t+=",",t+=eP(n);return t+"]"}(e.arrayValue):"mapValue"in e?function(e){let t=Object.keys(e.fields||{}).sort(),r="{",n=!0;for(let s of t)n?n=!1:r+=",",r+=`${s}:${eP(e.fields[s])}`;return r+"}"}(e.mapValue):T(61005,{value:e})}function eO(e,t){return{referenceValue:`projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`}}function eU(e){return!!e&&"integerValue"in e}function eM(e){return!!e&&"doubleValue"in e}function eF(e){return eU(e)||eM(e)}function eB(e){return!!e&&"arrayValue"in e}function eq(e){return!!e&&"nullValue"in e}function e$(e){return!!e&&"doubleValue"in e&&isNaN(Number(e.doubleValue))}function ez(e){return!!e&&"mapValue"in e}function eG(e){return(e?.mapValue?.fields||{})[eE]?.stringValue===eb}function ej(e){return(e?.mapValue?.fields||{})[eN]?.arrayValue}function eK(e){if(e.geoPointValue)return{geoPointValue:{...e.geoPointValue}};if(e.timestampValue&&"object"==typeof e.timestampValue)return{timestampValue:{...e.timestampValue}};if(e.mapValue){let t={mapValue:{fields:{}}};return G(e.mapValue.fields,(e,r)=>t.mapValue.fields[e]=eK(r)),t}if(e.arrayValue){let t={arrayValue:{values:[]}};for(let r=0;r<(e.arrayValue.values||[]).length;++r)t.arrayValue.values[r]=eK(e.arrayValue.values[r]);return t}return{...e}}function eQ(e){return(((e.mapValue||{}).fields||{}).__type__||{}).stringValue===eT}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eW{constructor(e){this.value=e}static empty(){return new eW({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(!ez(t=(t.mapValue.fields||{})[e.get(r)]))return null;return(t=(t.mapValue.fields||{})[e.lastSegment()])||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=eK(t)}setAll(e){let t=q.emptyPath(),r={},n=[];e.forEach((e,s)=>{if(!t.isImmediateParentOf(s)){let e=this.getFieldsMap(t);this.applyChanges(e,r,n),r={},n=[],t=s.popLast()}e?r[s.lastSegment()]=eK(e):n.push(s.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,n)}delete(e){let t=this.field(e.popLast());ez(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return eA(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let n=t.mapValue.fields[e.get(r)];ez(n)&&n.mapValue.fields||(n={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=n),t=n}return t.mapValue.fields}applyChanges(e,t,r){for(let n of(G(t,(t,r)=>e[t]=r),r))delete e[n]}clone(){return new eW(eK(this.value))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eH(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:e_(t)?"-0":t}}function eY(e){return{integerValue:""+e}}function eX(e,t,r){return"number"==typeof t&&Number.isInteger(t)&&!e_(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER?eY(t):eH(e,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eJ{constructor(){this._=void 0}}function eZ(e,t){return e instanceof e9?eF(t)?t:{integerValue:0}:null}class e0 extends eJ{}class e1 extends eJ{constructor(e){super(),this.elements=e}}function e2(e,t){let r=tt(t);for(let t of e.elements)r.some(e=>eA(e,t))||r.push(t);return{arrayValue:{values:r}}}class e3 extends eJ{constructor(e){super(),this.elements=e}}function e4(e,t){let r=tt(t);for(let t of e.elements)r=r.filter(e=>!eA(e,t));return{arrayValue:{values:r}}}class e6 extends eJ{constructor(e,t){super(),this.serializer=e,this.h=t}}class e9 extends e6{}class e5 extends e6{}class e8 extends e6{}function e7(e,t,r){if(!eF(t))return e.h;let n=r(te(t),te(e.h));return eU(t)&&eU(e.h)?eY(n):eH(e.serializer,n)}function te(e){return eo(e.integerValue||e.doubleValue)}function tt(e){return eB(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tr{constructor(e,t){this.field=e,this.transform=t}}class tn{constructor(e,t){this.version=e,this.transformResults=t}}class ts{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new ts}static exists(e){return new ts(void 0,e)}static updateTime(e){return new ts(e)}get isNone(){return void 0===this.updateTime&&void 0===this.exists}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function ti(e,t){return void 0!==e.updateTime?t.isFoundDocument()&&t.version.isEqual(e.updateTime):void 0===e.exists||e.exists===t.isFoundDocument()}class ta{}function to(e,t){if(!e.hasLocalMutations||t&&0===t.fields.length)return null;if(null===t)return e.isNoDocument()?new tp(e.key,ts.none()):new tc(e.key,e.data,ts.none());{let r=e.data,n=eW.empty(),s=new L(q.comparator);for(let e of t.fields)if(!s.has(e)){let t=r.field(e);null===t&&e.length>1&&(e=e.popLast(),t=r.field(e)),null===t?n.delete(e):n.set(e,t),s=s.add(e)}return new th(e.key,n,new $(s.toArray()),ts.none())}}function tu(e,t,r,n){return e instanceof tc?function(e,t,r,n){if(!ti(e.precondition,t))return r;let s=e.value.clone(),i=tf(e.fieldTransforms,n,t);return s.setAll(i),t.convertToFoundDocument(t.version,s).setHasLocalMutations(),null}(e,t,r,n):e instanceof th?function(e,t,r,n){if(!ti(e.precondition,t))return r;let s=tf(e.fieldTransforms,n,t),i=t.data;return(i.setAll(td(e)),i.setAll(s),t.convertToFoundDocument(t.version,i).setHasLocalMutations(),null===r)?null:r.unionWith(e.fieldMask.fields).unionWith(e.fieldTransforms.map(e=>e.field))}(e,t,r,n):ti(e.precondition,t)?(t.convertToNoDocument(t.version).setHasLocalMutations(),null):r}function tl(e,t){var r,n;return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&(r=e.fieldTransforms,n=t.fieldTransforms,!!(void 0===r&&void 0===n||!(!r||!n)&&V(r,n,(e,t)=>{var r,n;return e.field.isEqual(t.field)&&(r=e.transform,n=t.transform,r instanceof e1&&n instanceof e1||r instanceof e3&&n instanceof e3?V(r.elements,n.elements,eA):r instanceof e9&&n instanceof e9||r instanceof e5&&n instanceof e5||r instanceof e8&&n instanceof e8?eA(r.h,n.h):r instanceof e0&&n instanceof e0)})))&&(0===e.type?e.value.isEqual(t.value):1!==e.type||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}class tc extends ta{constructor(e,t,r,n=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=n,this.type=0}getFieldMask(){return null}}class th extends ta{constructor(e,t,r,n,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=n,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function td(e){let t=new Map;return e.fieldMask.fields.forEach(r=>{if(!r.isEmpty()){let n=e.data.field(r);t.set(r,n)}}),t}function tm(e,t,r){let n=new Map;b(e.length===r.length,32656,{T:r.length,P:e.length});for(let i=0;i<r.length;i++){var s;let a=e[i],o=a.transform,u=t.data.field(a.field);n.set(a.field,(s=r[i],o instanceof e1?e2(o,u):o instanceof e3?e4(o,u):s))}return n}function tf(e,t,r){let n=new Map;for(let s of e){let e=s.transform,i=r.data.field(s.field);n.set(s.field,e instanceof e0?function(e,t){let r={fields:{[ec]:{stringValue:el},[ed]:{timestampValue:{seconds:e.seconds,nanos:e.nanoseconds}}}};return t&&em(t)&&(t=ef(t)),t&&(r.fields[eh]=t),{mapValue:r}}(t,i):e instanceof e1?e2(e,i):e instanceof e3?e4(e,i):e instanceof e9?function(e,t){let r=eZ(e,t),n=te(r)+te(e.h);return eU(r)&&eU(e.h)?eY(n):eH(e.serializer,n)}(e,i):e instanceof e5?e7(e,i,Math.min):e instanceof e8?e7(e,i,Math.max):void 0)}return n}class tp extends ta{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class tg extends ta{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ty{constructor(e,t){this.position=e,this.inclusive=t}}function tw(e,t,r){let n=0;for(let s=0;s<e.position.length;s++){let i=t[s],a=e.position[s];if(n=i.field.isKeyField()?K.comparator(K.fromName(a.referenceValue),r.key):ek(a,r.data.field(i.field)),"desc"===i.dir&&(n*=-1),0!==n)break}return n}function tv(e,t){if(null===e)return null===t;if(null===t||e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let r=0;r<e.position.length;r++)if(!eA(e.position[r],t.position[r]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t_{}class tE extends t_{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?"in"===t||"not-in"===t?this.createKeyFieldInFilter(e,t,r):new tN(e,t,r):"array-contains"===t?new tV(e,r):"in"===t?new tA(e,r):"not-in"===t?new tD(e,r):"array-contains-any"===t?new tk(e,r):new tE(e,t,r)}static createKeyFieldInFilter(e,t,r){return"in"===t?new tS(e,r):new tI(e,r)}matches(e){let t=e.data.field(this.field);return"!="===this.op?null!==t&&void 0===t.nullValue&&this.matchesComparison(ek(t,this.value)):null!==t&&eV(this.value)===eV(t)&&this.matchesComparison(ek(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return 0===e;case"!=":return 0!==e;case">":return e>0;case">=":return e>=0;default:return T(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class tT extends t_{constructor(e,t){super(),this.filters=e,this.op=t,this.I=null}static create(e,t){return new tT(e,t)}matches(e){return tx(this)?void 0===this.filters.find(t=>!t.matches(e)):void 0!==this.filters.find(t=>t.matches(e))}getFlattenedFilters(){return null!==this.I||(this.I=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.I}getFilters(){return Object.assign([],this.filters)}}function tx(e){return"and"===e.op}function tb(e){for(let t of e.filters)if(t instanceof tT)return!1;return!0}class tN extends tE{constructor(e,t,r){super(e,t,r),this.key=K.fromName(r.referenceValue)}matches(e){let t=K.comparator(e.key,this.key);return this.matchesComparison(t)}}class tS extends tE{constructor(e,t){super(e,"in",t),this.keys=tC("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class tI extends tE{constructor(e,t){super(e,"not-in",t),this.keys=tC("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function tC(e,t){return(t.arrayValue?.values||[]).map(e=>K.fromName(e.referenceValue))}class tV extends tE{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return eB(t)&&eD(t.arrayValue,this.value)}}class tA extends tE{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return null!==t&&eD(this.value.arrayValue,t)}}class tD extends tE{constructor(e,t){super(e,"not-in",t)}matches(e){if(eD(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return null!==t&&void 0===t.nullValue&&!eD(this.value.arrayValue,t)}}class tk extends tE{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!eB(t)||!t.arrayValue.values)&&t.arrayValue.values.some(e=>eD(this.value.arrayValue,e))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tL{constructor(e,t="asc"){this.field=e,this.dir=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tR{static fromTimestamp(e){return new tR(e)}static min(){return new tR(new er(0,0))}static max(){return new tR(new er(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tP{constructor(e,t,r,n,s,i,a){this.key=e,this.documentType=t,this.version=r,this.readTime=n,this.createTime=s,this.data=i,this.documentState=a}static newInvalidDocument(e){return new tP(e,0,tR.min(),tR.min(),tR.min(),eW.empty(),0)}static newFoundDocument(e,t,r,n){return new tP(e,1,t,tR.min(),r,n,0)}static newNoDocument(e,t){return new tP(e,2,t,tR.min(),tR.min(),eW.empty(),0)}static newUnknownDocument(e,t){return new tP(e,3,t,tR.min(),tR.min(),eW.empty(),2)}convertToFoundDocument(e,t){return this.createTime.isEqual(tR.min())&&(2===this.documentType||0===this.documentType)&&(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=eW.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=eW.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=tR.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return 1===this.documentState}get hasCommittedMutations(){return 2===this.documentState}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return 0!==this.documentType}isFoundDocument(){return 1===this.documentType}isNoDocument(){return 2===this.documentType}isUnknownDocument(){return 3===this.documentType}isEqual(e){return e instanceof tP&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new tP(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}class tO{constructor(e,t,r,n){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=n}}tO.UNKNOWN_ID=-1;class tU{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new tU(tR.min(),K.empty(),-1)}static max(){return new tU(tR.max(),K.empty(),-1)}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tM{constructor(e,t=null,r=[],n=[],s=null,i=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=n,this.limit=s,this.startAt=i,this.endAt=a,this.R=null}}function tF(e,t=null,r=[],n=[],s=null,i=null,a=null){return new tM(e,t,r,n,s,i,a)}function tB(e){if(null===e.R){let t=e.path.canonicalString();null!==e.collectionGroup&&(t+="|cg:"+e.collectionGroup),t+="|f:"+e.filters.map(e=>(function e(t){if(t instanceof tE)return t.field.canonicalString()+t.op.toString()+eP(t.value);if(tb(t)&&tx(t))return t.filters.map(t=>e(t)).join(",");{let r=t.filters.map(t=>e(t)).join(",");return`${t.op}(${r})`}})(e)).join(",")+"|ob:"+e.orderBy.map(e=>e.field.canonicalString()+e.dir).join(","),null==e.limit||(t+="|l:"+e.limit),e.startAt&&(t+="|lb:"+(e.startAt.inclusive?"b:":"a:")+e.startAt.position.map(e=>eP(e)).join(",")),e.endAt&&(t+="|ub:"+(e.endAt.inclusive?"a:":"b:")+e.endAt.position.map(e=>eP(e)).join(",")),e.R=t}return e.R}function tq(e,t){if(e.limit!==t.limit||e.orderBy.length!==t.orderBy.length)return!1;for(let s=0;s<e.orderBy.length;s++){var r,n;if(r=e.orderBy[s],n=t.orderBy[s],!(r.dir===n.dir&&r.field.isEqual(n.field)))return!1}if(e.filters.length!==t.filters.length)return!1;for(let r=0;r<e.filters.length;r++)if(!function e(t,r){return t instanceof tE?r instanceof tE&&t.op===r.op&&t.field.isEqual(r.field)&&eA(t.value,r.value):t instanceof tT?r instanceof tT&&t.op===r.op&&t.filters.length===r.filters.length&&t.filters.reduce((t,n,s)=>t&&e(n,r.filters[s]),!0):void T(19439)}(e.filters[r],t.filters[r]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!tv(e.startAt,t.startAt)&&tv(e.endAt,t.endAt)}function t$(e){return!!e.isCorePipeline}function tz(e){return!!e.path&&K.isDocumentKey(e.path)&&null===e.collectionGroup&&0===e.filters.length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tG{constructor(e,t=null,r=[],n=[],s=null,i="F",a=null,o=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=n,this.limit=s,this.limitType=i,this.startAt=a,this.endAt=o,this.A=null,this.V=null,this.m=null,this.startAt,this.endAt}}function tj(e){return 0===e.filters.length&&null===e.limit&&null==e.startAt&&null==e.endAt&&(0===e.explicitOrderBy.length||1===e.explicitOrderBy.length&&e.explicitOrderBy[0].field.isKeyField())}function tK(e){return null!==e.collectionGroup}function tQ(e){if(null===e.A){let t;e.A=[];let r=new Set;for(let t of e.explicitOrderBy)e.A.push(t),r.add(t.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(t=new L(q.comparator),e.filters.forEach(e=>{e.getFlattenedFilters().forEach(e=>{e.isInequality()&&(t=t.add(e.field))})}),t).forEach(t=>{r.has(t.canonicalString())||t.isKeyField()||e.A.push(new tL(t,n))}),r.has(q.keyField().canonicalString())||e.A.push(new tL(q.keyField(),n))}return e.A}function tW(e){return e.V||(e.V=function(e,t){if("F"===e.limitType)return tF(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(e=>{let t="desc"===e.dir?"asc":"desc";return new tL(e.field,t)});let r=e.endAt?new ty(e.endAt.position,e.endAt.inclusive):null,n=e.startAt?new ty(e.startAt.position,e.startAt.inclusive):null;return tF(e.path,e.collectionGroup,t,e.filters,e.limit,r,n)}}(e,tQ(e))),e.V}function tH(e,t){let r=e.filters.concat([t]);return new tG(e.path,e.collectionGroup,e.explicitOrderBy.slice(),r,e.limit,e.limitType,e.startAt,e.endAt)}function tY(e,t){let r=e.explicitOrderBy.concat([t]);return new tG(e.path,e.collectionGroup,r,e.filters.slice(),e.limit,e.limitType,e.startAt,e.endAt)}function tX(e,t,r){return new tG(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,r,e.startAt,e.endAt)}function tJ(e,t){return new tG(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),e.limit,e.limitType,t,e.endAt)}function tZ(e,t){return new tG(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),e.limit,e.limitType,e.startAt,t)}function t0(e){var t;let r;return`Query(target=${r=(t=tW(e)).path.canonicalString(),null!==t.collectionGroup&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(e=>(function e(t){return t instanceof tE?`${t.field.canonicalString()} ${t.op} ${eP(t.value)}`:t instanceof tT?t.op.toString()+" {"+t.getFilters().map(e).join(" ,")+"}":"Filter"})(e)).join(", ")}]`),null==t.limit||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(e=>`${e.field.canonicalString()} (${e.dir})`).join(", ")}]`),t.startAt&&(r+=", startAt: "+(t.startAt.inclusive?"b:":"a:")+t.startAt.position.map(e=>eP(e)).join(",")),t.endAt&&(r+=", endAt: "+(t.endAt.inclusive?"a:":"b:")+t.endAt.position.map(e=>eP(e)).join(",")),`Target(${r})`}; limitType=${e.limitType})`}function t1(e,t){return t.isFoundDocument()&&function(e,t){let r=t.key.path;return null!==e.collectionGroup?t.key.hasCollectionId(e.collectionGroup)&&e.path.isPrefixOf(r):K.isDocumentKey(e.path)?e.path.isEqual(r):e.path.isImmediateParentOf(r)}(e,t)&&function(e,t){for(let r of tQ(e))if(!r.field.isKeyField()&&null===t.data.field(r.field))return!1;return!0}(e,t)&&function(e,t){for(let r of e.filters)if(!r.matches(t))return!1;return!0}(e,t)&&(!e.startAt||!!function(e,t,r){let n=tw(e,t,r);return e.inclusive?n<=0:n<0}(e.startAt,tQ(e),t))&&(!e.endAt||!!function(e,t,r){let n=tw(e,t,r);return e.inclusive?n>=0:n>0}(e.endAt,tQ(e),t))}function t2(e){return(t,r)=>{let n=!1;for(let s of tQ(e)){let e=function(e,t,r){let n=e.field.isKeyField()?K.comparator(t.key,r.key):function(e,t,r){let n=t.data.field(e),s=r.data.field(e);return null!==n&&null!==s?ek(n,s):T(42886)}(e.field,t,r);switch(e.dir){case"asc":return n;case"desc":return -1*n;default:return T(19790,{direction:e.dir})}}(s,t,r);if(0!==e)return e;n=n||s.field.isKeyField()}return 0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t3{constructor(e,t){this.count=e,this.unchangedNames=t}}function t4(e){if(void 0===e)return v("GRPC error has no .code"),P.UNKNOWN;switch(e){case s.OK:return P.OK;case s.CANCELLED:return P.CANCELLED;case s.UNKNOWN:return P.UNKNOWN;case s.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case s.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case s.INTERNAL:return P.INTERNAL;case s.UNAVAILABLE:return P.UNAVAILABLE;case s.UNAUTHENTICATED:return P.UNAUTHENTICATED;case s.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case s.NOT_FOUND:return P.NOT_FOUND;case s.ALREADY_EXISTS:return P.ALREADY_EXISTS;case s.PERMISSION_DENIED:return P.PERMISSION_DENIED;case s.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case s.ABORTED:return P.ABORTED;case s.OUT_OF_RANGE:return P.OUT_OF_RANGE;case s.UNIMPLEMENTED:return P.UNIMPLEMENTED;case s.DATA_LOSS:return P.DATA_LOSS;default:return T(39323,{code:e})}}(i=s||(s={}))[i.OK=0]="OK",i[i.CANCELLED=1]="CANCELLED",i[i.UNKNOWN=2]="UNKNOWN",i[i.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",i[i.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",i[i.NOT_FOUND=5]="NOT_FOUND",i[i.ALREADY_EXISTS=6]="ALREADY_EXISTS",i[i.PERMISSION_DENIED=7]="PERMISSION_DENIED",i[i.UNAUTHENTICATED=16]="UNAUTHENTICATED",i[i.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",i[i.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",i[i.ABORTED=10]="ABORTED",i[i.OUT_OF_RANGE=11]="OUT_OF_RANGE",i[i.UNIMPLEMENTED=12]="UNIMPLEMENTED",i[i.INTERNAL=13]="INTERNAL",i[i.UNAVAILABLE=14]="UNAVAILABLE",i[i.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t6{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(void 0!==r){for(let[t,n]of r)if(this.equalsFn(t,e))return n}}has(e){return void 0!==this.get(e)}set(e,t){let r=this.mapKeyFn(e),n=this.inner[r];if(void 0===n)return this.inner[r]=[[e,t]],void this.innerSize++;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return void(n[r]=[e,t]);n.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(void 0===r)return!1;for(let n=0;n<r.length;n++)if(this.equalsFn(r[n][0],e))return 1===r.length?delete this.inner[t]:r.splice(n,1),this.innerSize--,!0;return!1}forEach(e){G(this.inner,(t,r)=>{for(let[t,n]of r)e(t,n)})}isEmpty(){return j(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let t9=new A(K.comparator),t5=new A(K.comparator);function t8(...e){let t=t5;for(let r of e)t=t.insert(r.key,r);return t}function t7(e){let t=t5;return e.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function re(){return new t6(e=>e.toString(),(e,t)=>e.isEqual(t))}let rt=new A(K.comparator),rr=new L(K.comparator);function rn(...e){let t=rr;for(let r of e)t=t.add(r);return t}let rs=new L(S),ri=new l.z8([4294967295,4294967295],0);function ra(e){let t=(new TextEncoder).encode(e),r=new l.V8;return r.update(t),new Uint8Array(r.digest())}function ro(e){let t=new DataView(e.buffer),r=t.getUint32(0,!0),n=t.getUint32(4,!0),s=t.getUint32(8,!0),i=t.getUint32(12,!0);return[new l.z8([r,n],0),new l.z8([s,i],0)]}class ru{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new rl(`Invalid padding: ${t}`);if(r<0||e.length>0&&0===this.hashCount)throw new rl(`Invalid hash count: ${r}`);if(0===e.length&&0!==t)throw new rl(`Invalid padding when bitmap length is 0: ${t}`);this.p=8*e.length-t,this.S=l.z8.fromNumber(this.p)}v(e,t,r){let n=e.add(t.multiply(l.z8.fromNumber(r)));return 1===n.compare(ri)&&(n=new l.z8([n.getBits(0),n.getBits(1)],0)),n.modulo(this.S).toNumber()}D(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(0===this.p)return!1;let[t,r]=ro(ra(e));for(let e=0;e<this.hashCount;e++){let n=this.v(t,r,e);if(!this.D(n))return!1}return!0}static create(e,t,r){let n=new ru(new Uint8Array(Math.ceil(e/8)),e%8==0?0:8-e%8,t);return r.forEach(e=>n.insert(e)),n}insert(e){if(0===this.p)return;let[t,r]=ro(ra(e));for(let e=0;e<this.hashCount;e++){let n=this.v(t,r,e);this.C(n)}}C(e){this.bitmap[Math.floor(e/8)]|=1<<e%8}}class rl extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rc{constructor(e,t,r,n,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=n,this.augmentedDocumentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let n=new Map;return n.set(e,rh.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new rc(tR.min(),n,new A(S),t9,t9,rn())}}class rh{constructor(e,t,r,n,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=n,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new rh(r,t,rn(),rn(),rn())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rd{constructor(e,t,r,n){this.F=e,this.removedTargetIds=t,this.key=r,this.O=n}}class rm{constructor(e,t){this.targetId=e,this.M=t}}class rf{constructor(e,t,r=es.EMPTY_BYTE_STRING,n=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=n}}class rp{constructor(e){this.targetId=e,this.N=0,this.L=rv(),this.B=es.EMPTY_BYTE_STRING,this.U=!1,this.k=!0}get current(){return this.U}get resumeToken(){return this.B}get q(){return 0!==this.N}get $(){return this.k}K(e){e.approximateByteSize()>0&&(this.k=!0,this.B=e)}W(){let e=rn(),t=rn(),r=rn();return this.L.forEach((n,s)=>{switch(s){case 0:e=e.add(n);break;case 2:t=t.add(n);break;case 1:r=r.add(n);break;default:T(38017,{changeType:s})}}),new rh(this.B,this.U,e,t,r)}G(){this.k=!1,this.L=rv()}j(e,t){this.k=!0,this.L=this.L.insert(e,t)}H(e){this.k=!0,this.L=this.L.remove(e)}J(){this.N+=1}Y(){this.N-=1,b(this.N>=0,3241,{N:this.N,targetId:this.targetId})}Z(){this.k=!0,this.U=!0}}let rg="WatchChangeAggregator";class ry{constructor(e){this.X=e,this.ee=new Map,this.te=t9,this.ne=rw(),this.re=t9,this.ie=rw(),this.se=new A(S)}_e(e){for(let t of e.F)e.O&&e.O.isFoundDocument()?this.oe(t,e.O):this.ae(t,e.key,e.O);for(let t of e.removedTargetIds)this.ae(t,e.key,e.O)}ue(e){this.forEachTarget(e,t=>{let r=this.ee.get(t);if(r)switch(e.state){case 0:this.ce(t)&&r.K(e.resumeToken);break;case 1:r.Y(),r.q||r.G(),r.K(e.resumeToken);break;case 2:r.Y(),r.q||this.removeTarget(t);break;case 3:this.ce(t)&&(r.Z(),r.K(e.resumeToken));break;case 4:this.ce(t)&&(this.le(t),r.K(e.resumeToken));break;default:T(56790,{state:e.state})}else w(rg,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ee.forEach((e,r)=>{this.ce(r)&&t(r)})}Ee(e){return t$(e)?"documents"===e.getPipelineSourceType()&&1===e.getPipelineDocuments()?.length:tz(e)}he(e){let t=e.targetId,r=e.M.count,n=this.Te(t);if(n){let s=n.target;if(this.Ee(s)){if(0===r){let e=new K(t$(s)?F.fromString(s.getPipelineDocuments()[0]):s.path);this.ae(t,e,tP.newNoDocument(e,tR.min()))}else b(1===r,20013,"Single document existence filter with count: "+r)}else{let n=this.Pe(t);if(n!==r){let r=this.Ie(e),s=r?this.Re(r,e,n):1;0!==s&&(this.le(t),this.se=this.se.insert(t,2===s?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch"))}}}}Ie(e){let t,r;let n=e.M.unchangedNames;if(!n||!n.bits)return null;let{bits:{bitmap:s="",padding:i=0},hashCount:a=0}=n;try{t=eu(s).toUint8Array()}catch(e){if(e instanceof en)return _("Decoding the base64 bloom filter in existence filter failed ("+e.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw e}try{r=new ru(t,i,a)}catch(e){return _(e instanceof rl?"BloomFilter error: ":"Applying bloom filter failed: ",e),null}return 0===r.p?null:r}Re(e,t,r){return t.M.count===r-this.de(e,t.targetId)?0:2}de(e,t){let r=this.X.getRemoteKeysForTarget(t),n=0;return r.forEach(r=>{let s=this.X.Ve(),i=`projects/${s.projectId}/databases/${s.database}/documents/${r.path.canonicalString()}`;e.mightContain(i)||(this.ae(t,r,null),n++)}),n}fe(e){let t=new Map;this.ee.forEach((r,n)=>{let s=this.Te(n);if(s){if(r.current&&this.Ee(s.target)){let t=new K(t$(s.target)?F.fromString(s.target.getPipelineDocuments()[0]):s.target.path);this.me(t).has(n)||this.pe(n,t)||this.ae(n,t,tP.newNoDocument(t,e))}r.$&&(t.set(n,r.W()),r.G())}});let r=rn();this.ie.forEach((e,t)=>{let n=!0;t.forEachWhile(e=>{let t=this.Te(e);return!t||"TargetPurposeLimboResolution"===t.purpose||(n=!1,!1)}),n&&(r=r.add(e))}),this.te.forEach((t,r)=>r.setReadTime(e)),this.re.forEach((t,r)=>r.setReadTime(e));let n=new rc(e,t,this.se,this.te,this.re,r);return this.te=t9,this.ne=rw(),this.re=t9,this.ie=rw(),this.se=new A(S),n}oe(e,t){let r=this.ee.get(e);if(!r||!this.ce(e))return void w(rg,`addDocumentToTarget received document for unknown inactive target (${e})`);let n=this.pe(e,t.key)?2:0;r.j(t.key,n),t$(this.Te(e).target)&&"exact"!==this.Te(e).target.getPipelineFlavor()?this.re=this.re.insert(t.key,t):this.te=this.te.insert(t.key,t),this.ne=this.ne.insert(t.key,this.me(t.key).add(e)),this.ie=this.ie.insert(t.key,this.ge(t.key).add(e))}ae(e,t,r){let n=this.ee.get(e);n&&this.ce(e)?(this.pe(e,t)?n.j(t,1):n.H(t),this.ie=this.ie.insert(t,this.ge(t).delete(e)),this.ie=this.ie.insert(t,this.ge(t).add(e)),r&&(t$(this.Te(e).target)&&"exact"!==this.Te(e).target.getPipelineFlavor()?this.re=this.re.insert(t,r):this.te=this.te.insert(t,r))):w(rg,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ee.delete(e)}Pe(e){let t=this.ee.get(e);if(!t)return 0;let r=t.W();return this.X.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}J(e){let t=this.ee.get(e);t||(w(rg,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new rp(e),this.ee.set(e,t)),t.J()}ge(e){let t=this.ie.get(e);return t||(t=new L(S),this.ie=this.ie.insert(e,t)),t}me(e){let t=this.ne.get(e);return t||(t=new L(S),this.ne=this.ne.insert(e,t)),t}ce(e){let t=null!==this.Te(e);return t||w(rg,"Detected inactive target",e),t}Te(e){let t=this.ee.get(e);return void 0===t||t.q?null:this.X.ye(e)}le(e){this.ee.set(e,new rp(e)),this.X.getRemoteKeysForTarget(e).forEach(t=>{this.ae(e,t,null)})}pe(e,t){return this.X.getRemoteKeysForTarget(e).has(t)}}function rw(){return new A(K.comparator)}function rv(){return new A(K.comparator)}let r_={asc:"ASCENDING",desc:"DESCENDING"},rE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},rT={and:"AND",or:"OR"};class rx{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function rb(e,t){return e.useProto3Json||null==t?t:{value:t}}function rN(e,t){return e.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function rS(e){let t=ea(e);return new er(t.seconds,t.nanos)}function rI(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function rC(e,t){return rN(e,t.toTimestamp())}function rV(e){return b(!!e,49232),tR.fromTimestamp(rS(e))}function rA(e,t){return rD(e,t).canonicalString()}function rD(e,t){let r=new F(["projects",e.projectId,"databases",e.database]).child("documents");return void 0===t?r:r.child(t)}function rk(e){let t=F.fromString(e);return b(rq(t),10190,{key:t.toString()}),t}function rL(e,t){return rA(e.databaseId,t.path)}function rR(e,t){let r=rk(t);if(r.get(1)!==e.databaseId.projectId)throw new O(P.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+r.get(1)+" vs "+e.databaseId.projectId);if(r.get(3)!==e.databaseId.database)throw new O(P.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+r.get(3)+" vs "+e.databaseId.database);return new K(rU(r))}function rP(e,t){return rA(e.databaseId,t)}function rO(e){return new F(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function rU(e){return b(e.length>4&&"documents"===e.get(4),29091,{key:e.toString()}),e.popFirst(5)}function rM(e,t,r){return{name:rL(e,t),fields:r.value.mapValue.fields}}function rF(e){return{fieldPath:e.canonicalString()}}function rB(e){return q.fromServerFormat(e.fieldPath)}function rq(e){return e.length>=4&&"projects"===e.get(0)&&"databases"===e.get(2)}function r$(e){return!!e&&"function"==typeof e._toProto&&"ProtoValue"===e._protoValueType}function rz(e,t){let r={fields:{}};return t.forEach((t,n)=>{if("string"!=typeof n)throw Error(`Cannot encode map with non-string key: ${n}`);r.fields[n]=t._toProto(e)}),{mapValue:r}}function rG(e){return{stringValue:e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rj(e){return new rx(e,!0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rK{constructor(e){this._byteString=e}static fromBase64String(e){try{return new rK(es.fromBase64String(e))}catch(e){throw new O(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(e){return new rK(es.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:rK._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(et(e,rK._jsonSchema))return rK.fromBase64String(e.bytes)}}rK._jsonSchemaVersion="firestore/bytes/1.0",rK._jsonSchema={type:ee("string",rK._jsonSchemaVersion),bytes:ee("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rQ{constructor(...e){for(let t=0;t<e.length;++t)if(0===e[t].length)throw new O(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new q(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rW{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rH{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new O(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new O(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return S(this._lat,e._lat)||S(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:rH._jsonSchemaVersion}}static fromJSON(e){if(et(e,rH._jsonSchema))return new rH(e.latitude,e.longitude)}}rH._jsonSchemaVersion="firestore/geoPoint/1.0",rH._jsonSchema={type:ee("string",rH._jsonSchemaVersion),latitude:ee("number"),longitude:ee("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rY{constructor(e){this.uid=e}isAuthenticated(){return null!=this.uid}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}rY.UNAUTHENTICATED=new rY(null),rY.GOOGLE_CREDENTIALS=new rY("google-credentials-uid"),rY.FIRST_PARTY=new rY("first-party-uid"),rY.MOCK_USER=new rY("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rX{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rJ{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class rZ{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(rY.UNAUTHENTICATED))}shutdown(){}}class r0{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class r1{constructor(e){this.De=e,this.currentUser=rY.UNAUTHENTICATED,this.xe=0,this.forceRefresh=!1,this.auth=null}start(e,t){b(void 0===this.Ce,42304);let r=this.xe,n=e=>this.xe!==r?(r=this.xe,t(e)):Promise.resolve(),s=new rX;this.Ce=()=>{this.xe++,this.currentUser=this.Fe(),s.resolve(),s=new rX,e.enqueueRetryable(()=>n(this.currentUser))};let i=()=>{let t=s;e.enqueueRetryable(async()=>{await t.promise,await n(this.currentUser)})},a=e=>{w("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=e,this.Ce&&(this.auth.addAuthTokenListener(this.Ce),i())};this.De.onInit(e=>a(e)),setTimeout(()=>{if(!this.auth){let e=this.De.getImmediate({optional:!0});e?a(e):(w("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new rX)}},0),i()}getToken(){let e=this.xe,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(t=>this.xe!==e?(w("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):t?(b("string"==typeof t.accessToken,31837,{Oe:t}),new rJ(t.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Ce&&this.auth.removeAuthTokenListener(this.Ce),this.Ce=void 0}Fe(){let e=this.auth&&this.auth.getUid();return b(null===e||"string"==typeof e,2055,{Me:e}),new rY(e)}}class r2{constructor(e,t,r){this.Ne=e,this.Le=t,this.Be=r,this.type="FirstParty",this.user=rY.FIRST_PARTY,this.Ue=new Map}ke(){return this.Be?this.Be():null}get headers(){this.Ue.set("X-Goog-AuthUser",this.Ne);let e=this.ke();return e&&this.Ue.set("Authorization",e),this.Le&&this.Ue.set("X-Goog-Iam-Authorization-Token",this.Le),this.Ue}}class r3{constructor(e,t,r){this.Ne=e,this.Le=t,this.Be=r}getToken(){return Promise.resolve(new r2(this.Ne,this.Le,this.Be))}start(e,t){e.enqueueRetryable(()=>t(rY.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class r4{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class r6{constructor(e,t){this.qe=t,this.forceRefresh=!1,this.appCheck=null,this.$e=null,this.Ke=null,(0,o.rh)(e)&&e.settings.appCheckToken&&(this.Ke=e.settings.appCheckToken)}start(e,t){b(void 0===this.Ce,3512);let r=e=>{null!=e.error&&w("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${e.error.message}`);let r=e.token!==this.$e;return this.$e=e.token,w("FirebaseAppCheckTokenProvider",`Received ${r?"new":"existing"} token.`),r?t(e.token):Promise.resolve()};this.Ce=t=>{e.enqueueRetryable(()=>r(t))};let n=e=>{w("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=e,this.Ce&&this.appCheck.addTokenListener(this.Ce)};this.qe.onInit(e=>n(e)),setTimeout(()=>{if(!this.appCheck){let e=this.qe.getImmediate({optional:!0});e?n(e):w("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.Ke)return Promise.resolve(new r4(this.Ke));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(e=>e?(b("string"==typeof e.token,44558,{tokenResult:e}),this.$e=e.token,new r4(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Ce&&this.appCheck.removeTokenListener(this.Ce),this.Ce=void 0}}function r9(e){let t={};return void 0!==e.timeoutSeconds&&(t.timeoutSeconds=e.timeoutSeconds),t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r5{Qe(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let r8="ConnectivityMonitor";class r7{constructor(){this.We=()=>this.Ge(),this.ze=()=>this.je(),this.He=[],this.Je()}Qe(e){this.He.push(e)}shutdown(){window.removeEventListener("online",this.We),window.removeEventListener("offline",this.ze)}Je(){window.addEventListener("online",this.We),window.addEventListener("offline",this.ze)}Ge(){for(let e of(w(r8,"Network connectivity changed: AVAILABLE"),this.He))e(0)}je(){for(let e of(w(r8,"Network connectivity changed: UNAVAILABLE"),this.He))e(1)}static Ye(){return"undefined"!=typeof window&&void 0!==window.addEventListener&&void 0!==window.removeEventListener}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ne=null;function nt(){return null===ne?ne=268435456+Math.round(2147483648*Math.random()):ne++,"0x"+ne.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nr="RestConnection",nn={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class ns{get Ze(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),n=encodeURIComponent(this.databaseId.database);this.Xe=t+"://"+e.host,this.et=`projects/${r}/databases/${n}`,this.tt=this.databaseId.database===ey?`project_id=${r}`:`project_id=${r}&database_id=${n}`}nt(e,t,r,n,s){let i=nt(),a=this.rt(e,t.toUriEncodedString());w(nr,`Sending RPC '${e}' ${i}:`,a,r);let o={"google-cloud-resource-prefix":this.et,"x-goog-request-params":this.tt};this.it(o,n,s);let{host:l}=new URL(a),c=(0,u.Xx)(l);return this.st(e,a,o,r,c).then(t=>(w(nr,`Received RPC '${e}' ${i}: `,t),t),t=>{throw _(nr,`RPC '${e}' ${i} failed with error: `,t,"url: ",a,"request:",r),t})}_t(e,t,r,n,s,i){return this.nt(e,t,r,n,s)}it(e,t,r){if(e["X-Goog-Api-Client"]="gl-js/ fire/"+f,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((t,r)=>e[r]=t),r&&r.headers.forEach((t,r)=>e[r]=t),this.databaseInfo._customHeaders)for(let t of Object.keys(this.databaseInfo._customHeaders))e[t]=this.databaseInfo._customHeaders[t]}rt(e,t){let r=nn[e],n=`${this.Xe}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(n=`${n}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),n}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ni{constructor(e){this.ot=e.ot,this.ut=e.ut}ct(e){this.lt=e}Et(e){this.ht=e}Tt(e){this.Pt=e}onMessage(e){this.It=e}close(){this.ut()}send(e){this.ot(e)}Rt(){this.lt()}At(){this.ht()}Vt(e){this.Pt(e)}dt(e){this.It(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let na="WebChannelConnection",no=(e,t,r)=>{e.listen(t,e=>{try{r(e)}catch(e){setTimeout(()=>{throw e},0)}})};class nu extends ns{constructor(e){super(e),this.ft=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static gt(){nu.yt||(no((0,h.FJ)(),h.ju.STAT_EVENT,e=>{e.stat===h.kN.PROXY?w(na,"STAT_EVENT: detected buffering proxy"):e.stat===h.kN.NOPROXY&&w(na,"STAT_EVENT: detected no buffering proxy")}),nu.yt=!0)}st(e,t,r,n,s){let i=nt();return new Promise((s,a)=>{let o=new h.JJ;o.setWithCredentials(!0),o.listenOnce(h.tw.COMPLETE,()=>{try{switch(o.getLastErrorCode()){case h.jK.NO_ERROR:let t=o.getResponseJson();w(na,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(t)),s(t);break;case h.jK.TIMEOUT:w(na,`RPC '${e}' ${i} timed out`),a(new O(P.DEADLINE_EXCEEDED,"Request time out"));break;case h.jK.HTTP_ERROR:let r=o.getStatus();if(w(na,`RPC '${e}' ${i} failed with status:`,r,"response text:",o.getResponseText()),r>0){let e=o.getResponseJson();Array.isArray(e)&&(e=e[0]);let t=e?.error;if(t&&t.status&&t.message){let e=function(e){let t=e.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(t)>=0?t:P.UNKNOWN}(t.status);a(new O(e,t.message))}else a(new O(P.UNKNOWN,"Server responded with status "+o.getStatus()))}else a(new O(P.UNAVAILABLE,"Connection failed."));break;default:T(9055,{wt:e,streamId:i,bt:o.getLastErrorCode(),St:o.getLastError()})}}finally{w(na,`RPC '${e}' ${i} completed.`)}});let u=JSON.stringify(n);w(na,`RPC '${e}' ${i} sending request:`,n),o.send(t,"POST",u,r,15)})}vt(e,t,r){let n=nt(),i=[this.Xe,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;void 0!==u&&(o.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(o.useFetchStreams=!0),this.it(o.initMessageHeaders,t,r),o.encodeInitMessageHeaders=!0;let l=i.join("");w(na,`Creating RPC '${e}' stream ${n}: ${l}`,o);let c=a.createWebChannel(l,o);this.Dt(c);let d=!1,m=!1,f=new ni({ot:t=>{m?w(na,`Not sending because RPC '${e}' stream ${n} is closed:`,t):(d||(w(na,`Opening RPC '${e}' stream ${n} transport.`),c.open(),d=!0),w(na,`RPC '${e}' stream ${n} sending:`,t),c.send(t))},ut:()=>c.close()});return no(c,h.ii.EventType.OPEN,()=>{m||(w(na,`RPC '${e}' stream ${n} transport opened.`),f.Rt())}),no(c,h.ii.EventType.CLOSE,()=>{m||(m=!0,w(na,`RPC '${e}' stream ${n} transport closed`),f.Vt(),this.xt(c))}),no(c,h.ii.EventType.ERROR,t=>{m||(m=!0,_(na,`RPC '${e}' stream ${n} transport errored. Name:`,t.name,"Message:",t.message),f.Vt(new O(P.UNAVAILABLE,"The operation could not be completed")))}),no(c,h.ii.EventType.MESSAGE,t=>{if(!m){let r=t.data[0];b(!!r,16349);let i=r?.error||r[0]?.error;if(i){w(na,`RPC '${e}' stream ${n} received error:`,i);let t=i.status,r=function(e){let t=s[e];if(void 0!==t)return t4(t)}(t),a=i.message;"NOT_FOUND"===t&&a.includes("database")&&a.includes("does not exist")&&a.includes(this.databaseId.database)&&_(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),void 0===r&&(r=P.INTERNAL,a="Unknown error status: "+t+" with message "+i.message),m=!0,f.Vt(new O(r,a)),c.close()}else w(na,`RPC '${e}' stream ${n} received:`,r),f.dt(r)}}),nu.gt(),setTimeout(()=>{f.At()},0),f}terminate(){this.ft.forEach(e=>e.close()),this.ft=[]}Dt(e){this.ft.push(e)}xt(e){this.ft=this.ft.filter(t=>t===e)}it(e,t,r){super.it(e,t,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return(0,h.UE)()}}nu.yt=!1;class nl{constructor(e,t,r=1e3,n=1.5,s=6e4){this.Ct=e,this.timerId=t,this.Ft=r,this.Ot=n,this.Mt=s,this.Nt=0,this.Lt=null,this.Bt=Date.now(),this.reset()}reset(){this.Nt=0}Ut(){this.Nt=this.Mt}kt(e){this.cancel();let t=Math.floor(this.Nt+this.qt()),r=Math.max(0,Date.now()-this.Bt),n=Math.max(0,t-r);n>0&&w("ExponentialBackoff",`Backing off for ${n} ms (base delay: ${this.Nt} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.Lt=this.Ct.enqueueAfterDelay(this.timerId,n,()=>(this.Bt=Date.now(),e())),this.Nt*=this.Ot,this.Nt<this.Ft&&(this.Nt=this.Ft),this.Nt>this.Mt&&(this.Nt=this.Mt)}$t(){null!==this.Lt&&(this.Lt.skipDelay(),this.Lt=null)}cancel(){null!==this.Lt&&(this.Lt.cancel(),this.Lt=null)}qt(){return(Math.random()-.5)*this.Nt}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nc="PersistentStream";class nh{constructor(e,t,r,n,s,i,a,o){this.Ct=e,this.Kt=r,this.Qt=n,this.connection=s,this.authCredentialsProvider=i,this.appCheckCredentialsProvider=a,this.listener=o,this.state=0,this.Wt=0,this.Gt=null,this.zt=null,this.stream=null,this.jt=0,this.Ht=new nl(e,t)}Jt(){return 1===this.state||5===this.state||this.Yt()}Yt(){return 2===this.state||3===this.state}start(){this.jt=0,4!==this.state?this.auth():this.Zt()}async stop(){this.Jt()&&await this.close(0)}Xt(){this.state=0,this.Ht.reset()}en(){this.Yt()&&null===this.Gt&&(this.Gt=this.Ct.enqueueAfterDelay(this.Kt,6e4,()=>this.tn()))}nn(e){this.rn(),this.stream.send(e)}async tn(){if(this.Yt())return this.close(0)}rn(){this.Gt&&(this.Gt.cancel(),this.Gt=null)}sn(){this.zt&&(this.zt.cancel(),this.zt=null)}async close(e,t){this.rn(),this.sn(),this.Ht.cancel(),this.Wt++,4!==e?this.Ht.reset():t&&t.code===P.RESOURCE_EXHAUSTED?(v(t.toString()),v("Using maximum backoff delay to prevent overloading the backend."),this.Ht.Ut()):t&&t.code===P.UNAUTHENTICATED&&3!==this.state&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),null!==this.stream&&(this._n(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Tt(t)}_n(){}auth(){this.state=1;let e=this.an(this.Wt),t=this.Wt;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([e,r])=>{this.Wt===t&&this.un(e,r)},t=>{e(()=>{let e=new O(P.UNKNOWN,"Fetching auth token failed: "+t.message);return this.cn(e)})})}un(e,t){let r=this.an(this.Wt);this.stream=this.En(e,t),this.stream.ct(()=>{r(()=>this.listener.ct())}),this.stream.Et(()=>{r(()=>(this.state=2,this.zt=this.Ct.enqueueAfterDelay(this.Qt,1e4,()=>(this.Yt()&&(this.state=3),Promise.resolve())),this.listener.Et()))}),this.stream.Tt(e=>{r(()=>this.cn(e))}),this.stream.onMessage(e=>{r(()=>1==++this.jt?this.hn(e):this.onNext(e))})}Zt(){this.state=5,this.Ht.kt(async()=>{this.state=0,this.start()})}cn(e){return w(nc,`close with error: ${e}`),this.stream=null,this.close(4,e)}an(e){return t=>{this.Ct.enqueueAndForget(()=>this.Wt===e?t():(w(nc,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class nd extends nh{constructor(e,t,r,n,s,i){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,n,i),this.serializer=s}En(e,t){return this.connection.vt("Listen",e,t)}hn(e){return this.onNext(e)}onNext(e){this.Ht.reset();let t=function(e,t){let r;if("targetChange"in t){var n,s;t.targetChange;let i="NO_CHANGE"===(n=t.targetChange.targetChangeType||"NO_CHANGE")?0:"ADD"===n?1:"REMOVE"===n?2:"CURRENT"===n?3:"RESET"===n?4:T(39313,{state:n}),a=t.targetChange.targetIds||[],o=(s=t.targetChange.resumeToken,e.useProto3Json?(b(void 0===s||"string"==typeof s,58123),es.fromBase64String(s||"")):(b(void 0===s||s instanceof m||s instanceof Uint8Array,16193),es.fromUint8Array(s||new Uint8Array))),u=t.targetChange.cause;r=new rf(i,a,o,u&&new O(void 0===u.code?P.UNKNOWN:t4(u.code),u.message||"")||null)}else if("documentChange"in t){t.documentChange;let n=t.documentChange;n.document,n.document.name,n.document.updateTime;let s=rR(e,n.document.name),i=rV(n.document.updateTime),a=n.document.createTime?rV(n.document.createTime):tR.min(),o=new eW({mapValue:{fields:n.document.fields}}),u=tP.newFoundDocument(s,i,a,o);r=new rd(n.targetIds||[],n.removedTargetIds||[],u.key,u)}else if("documentDelete"in t){t.documentDelete;let n=t.documentDelete;n.document;let s=rR(e,n.document),i=n.readTime?rV(n.readTime):tR.min(),a=tP.newNoDocument(s,i);r=new rd([],n.removedTargetIds||[],a.key,a)}else if("documentRemove"in t){t.documentRemove;let n=t.documentRemove;n.document;let s=rR(e,n.document);r=new rd([],n.removedTargetIds||[],s,null)}else{if(!("filter"in t))return T(11601,{we:t});{t.filter;let e=t.filter;e.targetId;let{count:n=0,unchangedNames:s}=e,i=new t3(n,s);r=new rm(e.targetId,i)}}return r}(this.serializer,e),r=function(e){if(!("targetChange"in e))return tR.min();let t=e.targetChange;return t.targetIds&&t.targetIds.length?tR.min():t.readTime?rV(t.readTime):tR.min()}(e);return this.listener.Tn(t,r)}Pn(e){let t={};t.database=rO(this.serializer),t.addTarget=function(e,t){let r;let n=t.target;if((r=t$(n)?{pipelineQuery:{structuredPipeline:{pipeline:{stages:n.stages.map(t=>t._toProto(e))}}}}:tz(n)?{documents:{documents:[rP(e,n.path)]}}:{query:function(e,t){var r,n;let s;let i={structuredQuery:{}},a=t.path;null!==t.collectionGroup?(s=a,i.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(s=a.popLast(),i.structuredQuery.from=[{collectionId:a.lastSegment()}]),i.parent=rP(e,s);let o=function(e){if(0!==e.length)return function e(t){return t instanceof tE?function(e){if("=="===e.op){if(e$(e.value))return{unaryFilter:{field:rF(e.field),op:"IS_NAN"}};if(eq(e.value))return{unaryFilter:{field:rF(e.field),op:"IS_NULL"}}}else if("!="===e.op){if(e$(e.value))return{unaryFilter:{field:rF(e.field),op:"IS_NOT_NAN"}};if(eq(e.value))return{unaryFilter:{field:rF(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:rF(e.field),op:rE[e.op],value:e.value}}}(t):t instanceof tT?function(t){let r=t.getFilters().map(t=>e(t));return 1===r.length?r[0]:{compositeFilter:{op:rT[t.op],filters:r}}}(t):T(54877,{filter:t})}(tT.create(e,"and"))}(t.filters);o&&(i.structuredQuery.where=o);let u=function(e){if(0!==e.length)return e.map(e=>({field:rF(e.field),direction:r_[e.dir]}))}(t.orderBy);u&&(i.structuredQuery.orderBy=u);let l=rb(e,t.limit);return null!==l&&(i.structuredQuery.limit=l),t.startAt&&(i.structuredQuery.startAt={before:(r=t.startAt).inclusive,values:r.position}),t.endAt&&(i.structuredQuery.endAt={before:!(n=t.endAt).inclusive,values:n.position}),{Se:i,parent:s}}(e,n).Se}).targetId=t.targetId,t.resumeToken.approximateByteSize()>0){r.resumeToken=rI(e,t.resumeToken);let n=rb(e,t.expectedCount);null!==n&&(r.expectedCount=n)}else if(t.snapshotVersion.compareTo(tR.min())>0){r.readTime=rN(e,t.snapshotVersion.toTimestamp());let n=rb(e,t.expectedCount);null!==n&&(r.expectedCount=n)}return r}(this.serializer,e);let r=function(e,t){let r=function(e){switch(e){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return T(28987,{purpose:e})}}(t.purpose);return null==r?null:{"goog-listen-tags":r}}(this.serializer,e);r&&(t.labels=r),this.nn(t)}In(e){let t={};t.database=rO(this.serializer),t.removeTarget=e,this.nn(t)}}class nm extends nh{constructor(e,t,r,n,s,i){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,n,i),this.serializer=s}get Rn(){return this.jt>0}start(){this.lastStreamToken=void 0,super.start()}_n(){this.Rn&&this.An([])}En(e,t){return this.connection.vt("Write",e,t)}hn(e){return b(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,b(!e.writeResults||0===e.writeResults.length,55816),this.listener.Vn()}onNext(e){var t,r;b(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.Ht.reset();let n=(t=e.writeResults,r=e.commitTime,t&&t.length>0?(b(void 0!==r,14353),t.map(e=>{let t;return(t=e.updateTime?rV(e.updateTime):rV(r)).isEqual(tR.min())&&(t=rV(r)),new tn(t,e.transformResults||[])})):[]),s=rV(e.commitTime);return this.listener.dn(s,n)}fn(){let e={};e.database=rO(this.serializer),this.nn(e)}An(e){let t={streamToken:this.lastStreamToken,writes:e.map(e=>(function(e,t){var r;let n;if(t instanceof tc)n={update:rM(e,t.key,t.value)};else if(t instanceof tp)n={delete:rL(e,t.key)};else if(t instanceof th)n={update:rM(e,t.key,t.data),updateMask:function(e){let t=[];return e.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}(t.fieldMask)};else{if(!(t instanceof tg))return T(16599,{be:t.type});n={verify:rL(e,t.key)}}return t.fieldTransforms.length>0&&(n.updateTransforms=t.fieldTransforms.map(e=>(function(e,t){let r=t.transform;if(r instanceof e0)return{fieldPath:t.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(r instanceof e1)return{fieldPath:t.field.canonicalString(),appendMissingElements:{values:r.elements}};if(r instanceof e3)return{fieldPath:t.field.canonicalString(),removeAllFromArray:{values:r.elements}};if(r instanceof e9)return{fieldPath:t.field.canonicalString(),increment:r.h};if(r instanceof e5)return{fieldPath:t.field.canonicalString(),minimum:r.h};if(r instanceof e8)return{fieldPath:t.field.canonicalString(),maximum:r.h};throw T(20930,{transform:t.transform})})(0,e))),t.precondition.isNone||(n.currentDocument=void 0!==(r=t.precondition).updateTime?{updateTime:rC(e,r.updateTime)}:void 0!==r.exists?{exists:r.exists}:T(27497)),n})(this.serializer,e))};this.nn(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nf{}class np extends nf{constructor(e,t,r,n){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=n,this.mn=!1}pn(){if(this.mn)throw new O(P.FAILED_PRECONDITION,"The client has already been terminated.")}nt(e,t,r,n){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,i])=>this.connection.nt(e,rD(t,r),n,s,i)).catch(e=>{throw"FirebaseError"===e.name?(e.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new O(P.UNKNOWN,e.toString())})}_t(e,t,r,n,s){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection._t(e,rD(t,r),n,i,a,s)).catch(e=>{throw"FirebaseError"===e.name?(e.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new O(P.UNKNOWN,e.toString())})}terminate(){this.mn=!0,this.connection.terminate()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ng=new Map,ny={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0};class nw{static withCacheSize(e){return new nw(e,nw.DEFAULT_COLLECTION_PERCENTILE,nw.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}nw.DEFAULT_COLLECTION_PERCENTILE=10,nw.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,nw.DEFAULT=new nw(41943040,nw.DEFAULT_COLLECTION_PERCENTILE,nw.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),nw.DISABLED=new nw(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nv{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=e=>this.gn(e),this.yn=e=>t.writeSequenceNumber(e))}gn(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.yn&&this.yn(e),e}}nv.wn=-1;class n_{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nE(e){if(e.code!==P.FAILED_PRECONDITION||"The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab."!==e.message)throw e;w("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nT{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&T(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new nT((r,n)=>{this.nextCallback=t=>{this.wrapSuccess(e,t).next(r,n)},this.catchCallback=e=>{this.wrapFailure(t,e).next(r,n)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof nT?t:nT.resolve(t)}catch(e){return nT.reject(e)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):nT.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):nT.reject(t)}static resolve(e){return new nT((t,r)=>{t(e)})}static reject(e){return new nT((t,r)=>{r(e)})}static waitFor(e){return new nT((t,r)=>{let n=0,s=0,i=!1;e.forEach(e=>{++n,e.next(()=>{++s,i&&s===n&&t()},e=>r(e))}),i=!0,s===n&&t()})}static or(e){let t=nT.resolve(!1);for(let r of e)t=t.next(e=>e?nT.resolve(e):r());return t}static forEach(e,t){let r=[];return e.forEach((e,n)=>{r.push(t.call(this,e,n))}),this.waitFor(r)}static mapArray(e,t){return new nT((r,n)=>{let s=e.length,i=Array(s),a=0;for(let o=0;o<s;o++){let u=o;t(e[u]).next(e=>{i[u]=e,++a===s&&r(i)},e=>n(e))}})}static doWhile(e,t){return new nT((r,n)=>{let s=()=>{!0===e()?t().next(()=>{s()},n):r()};s()})}}function nx(e){return"IndexedDbTransactionError"===e.name}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nb="LruGarbageCollector";function nN([e,t],[r,n]){let s=S(e,r);return 0===s?S(t,n):s}class nS{constructor(e){this.Yn=e,this.buffer=new L(nN),this.Zn=0}Xn(){return++this.Zn}er(e){let t=[e,this.Xn()];if(this.buffer.size<this.Yn)this.buffer=this.buffer.add(t);else{let e=this.buffer.last();0>nN(t,e)&&(this.buffer=this.buffer.delete(e).add(t))}}get maxValue(){return this.buffer.last()[0]}}class nI{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.tr=null}start(){-1!==this.garbageCollector.params.cacheSizeCollectionThreshold&&this.nr(6e4)}stop(){this.tr&&(this.tr.cancel(),this.tr=null)}get started(){return null!==this.tr}nr(e){w(nb,`Garbage collection scheduled in ${e}ms`),this.tr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.tr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){nx(e)?w(nb,"Ignoring IndexedDB error during garbage collection: ",e):await nE(e)}await this.nr(3e5)})}}class nC{constructor(e,t){this.rr=e,this.params=t}calculateTargetCount(e,t){return this.rr.ir(e).next(e=>Math.floor(t/100*e))}nthSequenceNumber(e,t){if(0===t)return nT.resolve(nv.wn);let r=new nS(t);return this.rr.forEachTarget(e,e=>r.er(e.sequenceNumber)).next(()=>this.rr.sr(e,e=>r.er(e))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.rr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.rr.removeOrphanedDocuments(e,t)}collect(e,t){return -1===this.params.cacheSizeCollectionThreshold?(w("LruGarbageCollector","Garbage collection skipped; disabled"),nT.resolve(ny)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(w("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ny):this._r(e,t))}getCacheSize(e){return this.rr.getCacheSize(e)}_r(e,t){let r,n,s,i,a,o,u;let l=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(t=>(t>this.params.maximumSequenceNumbersToCollect?(w("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${t}`),n=this.params.maximumSequenceNumbersToCollect):n=t,i=Date.now(),this.nthSequenceNumber(e,n))).next(n=>(r=n,a=Date.now(),this.removeTargets(e,r,t))).next(t=>(s=t,o=Date.now(),this.removeOrphanedDocuments(e,r))).next(e=>(u=Date.now(),y()<=c.in.DEBUG&&w("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${i-l}ms
	Determined least recently used ${n} in `+(a-i)+"ms\n"+`	Removed ${s} targets in `+(o-a)+"ms\n"+`	Removed ${e} documents in `+(u-o)+"ms\n"+`Total Duration: ${u-l}ms`),nT.resolve({didRun:!0,sequenceNumbersCollected:n,targetsRemoved:s,documentsRemoved:e})))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nV="firestore.googleapis.com";class nA{constructor(e){if(void 0===e.host){if(void 0!==e.ssl)throw new O(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=nV,this.ssl=!0}else this.host=e.host,this.ssl=e.ssl??!0;if(this.isUsingEmulator=void 0!==e.emulatorOptions,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),void 0===e.cacheSizeBytes)this.cacheSizeBytes=41943040;else{if(-1!==e.cacheSizeBytes&&e.cacheSizeBytes<1048576)throw new O(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(function(e,t,r,n){if(!0===t&&!0===n)throw new O(P.INVALID_ARGUMENT,`${e} and ${r} cannot be used together.`)}("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:void 0===e.experimentalAutoDetectLongPolling?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=r9(e.experimentalLongPollingOptions??{}),function(e){if(void 0!==e.timeoutSeconds){if(isNaN(e.timeoutSeconds))throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (must not be NaN)`);if(e.timeoutSeconds<5)throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (minimum allowed value is 5)`);if(e.timeoutSeconds>30)throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,void 0!==e.grpcFlowControlWindow){if("number"!=typeof e.grpcFlowControlWindow||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new O(P.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){var t,r;return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(t=this.experimentalLongPollingOptions,r=e.experimentalLongPollingOptions,t.timeoutSeconds===r.timeoutSeconds)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&function(e,t){if(e===t)return!0;if(!e||!t)return!1;let r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(let n of r)if(e[n]!==t[n])return!1;return!0}(this._customHeaders,e._customHeaders)}}let nD=class{constructor(e,t,r,n){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=n,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new nA({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new O(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return"notTerminated"!==this._terminateTask}_setSettings(e){if(this._settingsFrozen)throw new O(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new nA(e),this._emulatorOptions=e.emulatorOptions||{},void 0!==e.credentials&&(this._authCredentials=function(e){if(!e)return new rZ;switch(e.type){case"firstParty":return new r3(e.sessionIndex||"0",e.iamToken||null,e.authTokenFactory||null);case"provider":return e.client;default:throw new O(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return"notTerminated"===this._terminateTask&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){"notTerminated"===this._terminateTask?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){let t=ng.get(e);t&&(w("ComponentProvider","Removing Datastore"),ng.delete(e),t.terminate())}(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nk{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new nk(this.firestore,e,this._query)}}class nL{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new nR(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new nL(this.firestore,e,this._key)}toJSON(){return{type:nL._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(et(t,nL._jsonSchema))return new nL(e,r||null,new K(F.fromString(t.referencePath)))}}nL._jsonSchemaVersion="firestore/documentReference/1.0",nL._jsonSchema={type:ee("string",nL._jsonSchemaVersion),referencePath:ee("string")};class nR extends nk{constructor(e,t,r){super(e,t,new tG(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new nL(this.firestore,null,new K(e))}withConverter(e){return new nR(this.firestore,e,this._path)}}function nP(e,t,...r){if(e=(0,u.m9)(e),Q("collection","path",t),e instanceof nD){let n=F.fromString(t,...r);return H(n),new nR(e,null,n)}{if(!(e instanceof nL||e instanceof nR))throw new O(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=e._path.child(F.fromString(t,...r));return H(n),new nR(e.firestore,null,n)}}function nO(e,t,...r){if(e=(0,u.m9)(e),1==arguments.length&&(t=N.newId()),Q("doc","path",t),e instanceof nD){let n=F.fromString(t,...r);return W(n),new nL(e,null,new K(n))}{if(!(e instanceof nL||e instanceof nR))throw new O(P.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=e._path.child(F.fromString(t,...r));return W(n),new nL(e.firestore,e instanceof nR?e.converter:null,new K(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nU{constructor(e){this._values=(e||[]).map(e=>e)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(e,t){if(e.length!==t.length)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r])return!1;return!0}(this._values,e._values)}toJSON(){return{type:nU._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(et(e,nU._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(e=>"number"==typeof e))return new nU(e.vectorValues);throw new O(P.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}nU._jsonSchemaVersion="firestore/vectorValue/1.0",nU._jsonSchema={type:ee("string",nU._jsonSchemaVersion),vectorValues:ee("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nM=/^__.*__$/;class nF{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return null!==this.fieldMask?new th(e,this.data,this.fieldMask,t,this.fieldTransforms):new tc(e,this.data,t,this.fieldTransforms)}}class nB{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new th(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function nq(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw T(40011,{dataSource:e})}}class n${constructor(e,t,r,n,s,i){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=n,void 0===s&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=i||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n$({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return n6(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return void 0!==this.fieldMask.find(t=>e.isPrefixOf(t))||void 0!==this.fieldTransforms.find(t=>e.isPrefixOf(t.field))}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(0===e.length)throw this.createError("Document fields must not be empty");if(nq(this.dataSource)&&nM.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class nz{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||rj(e)}createContext(e,t,r,n=!1){return new n$({dataSource:e,methodName:t,targetDoc:r,path:q.emptyPath(),arrayElement:!1,hasConverter:n},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function nG(e){let t=e._freezeSettings(),r=rj(e._databaseId);return new nz(e._databaseId,!!t.ignoreUndefinedProperties,r)}function nj(e,t,r,n,s,i={}){let a,o;let u=e.createContext(i.merge||i.mergeFields?2:0,t,r,s);n1("Data must be an object, but it was:",u,n);let l=nJ(n,u);if(i.merge)a=new $(u.fieldMask),o=u.fieldTransforms;else if(i.mergeFields){let e=[];for(let n of i.mergeFields){let s=n2(t,n,r);if(!u.contains(s))throw new O(P.INVALID_ARGUMENT,`Field '${s}' is specified in your field mask but missing from your input data.`);n9(e,s)||e.push(s)}a=new $(e),o=u.fieldTransforms.filter(e=>a.covers(e.field))}else a=null,o=u.fieldTransforms;return new nF(new eW(l),a,o)}class nK extends rW{_toFieldTransform(e){if(2!==e.dataSource)throw 1===e.dataSource?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof nK}}class nQ extends rW{_toFieldTransform(e){return new tr(e.path,new e0)}isEqual(e){return e instanceof nQ}}function nW(e,t,r,n){let s=e.createContext(1,t,r);n1("Data must be an object, but it was:",s,n);let i=[],a=eW.empty();return G(n,(e,n)=>{let o=n4(t,e,r);n=(0,u.m9)(n);let l=s.childContextForFieldPath(o);if(n instanceof nK)i.push(o);else{let e=nX(n,l);null!=e&&(i.push(o),a.set(o,e))}}),new nB(a,new $(i),s.fieldTransforms)}function nH(e,t,r,n,s,i){let a=e.createContext(1,t,r),o=[n2(t,n,r)],l=[s];if(i.length%2!=0)throw new O(P.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let e=0;e<i.length;e+=2)o.push(n2(t,i[e])),l.push(i[e+1]);let c=[],h=eW.empty();for(let e=o.length-1;e>=0;--e)if(!n9(c,o[e])){let t=o[e],r=l[e];r=(0,u.m9)(r);let n=a.childContextForFieldPath(t);if(r instanceof nK)c.push(t);else{let e=nX(r,n);null!=e&&(c.push(t),h.set(t,e))}}return new nB(h,new $(c),a.fieldTransforms)}function nY(e,t,r,n=!1){return nX(r,e.createContext(n?4:3,t))}function nX(e,t,r){if(n0(e=(0,u.m9)(e)))return n1("Unsupported field value:",t,e),nJ(e,t);if(e instanceof rW)return function(e,t){if(!nq(t.dataSource))throw t.createError(`${e._methodName}() can only be used with update() and set()`);if(!t.path)throw t.createError(`${e._methodName}() is not currently supported inside arrays`);let r=e._toFieldTransform(t);r&&t.fieldTransforms.push(r)}(e,t),null;if(void 0===e&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.arrayElement&&4!==t.dataSource)throw t.createError("Nested arrays are not supported");return function(e,t){let r=[],n=0;for(let s of e){let e=nX(s,t.childContextForArray(n));null==e&&(e={nullValue:"NULL_VALUE"}),r.push(e),n++}return{arrayValue:{values:r}}}(e,t)}return function(e,t,r){if(null===(e=(0,u.m9)(e)))return{nullValue:"NULL_VALUE"};if("number"==typeof e)return eX(t.serializer,e);if("boolean"==typeof e)return{booleanValue:e};if("string"==typeof e)return{stringValue:e};if(e instanceof Date){let r=er.fromDate(e);return{timestampValue:rN(t.serializer,r)}}if(e instanceof er){let r=new er(e.seconds,1e3*Math.floor(e.nanoseconds/1e3));return{timestampValue:rN(t.serializer,r)}}if(nZ(e)){let r=er.fromInstant(e),n=new er(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:rN(t.serializer,n)}}if(e instanceof rH)return{geoPointValue:{latitude:e.latitude,longitude:e.longitude}};if(e instanceof rK)return{bytesValue:rI(t.serializer,e._byteString)};if(e instanceof nL){let r=t.databaseId,n=e.firestore._databaseId;if(!n.isEqual(r))throw t.createError(`Document reference is for database ${n.projectId}/${n.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:rA(e.firestore._databaseId||t.databaseId,e._key.path)}}if(e instanceof nU){var n;return{mapValue:{fields:{[eE]:{stringValue:eb},[eN]:{arrayValue:{values:((n=e)instanceof nU?n.toArray():n).map(e=>{if("number"!=typeof e)throw t.createError("VectorValues must only contain numeric values.");return eH(t.serializer,e)})}}}}}}if(r$(e))return e._toProto(t.serializer);throw t.createError(`Unsupported field value: ${X(e)}`)}(e,t)}function nJ(e,t){let r={};return j(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):G(e,(e,n)=>{let s=nX(n,t.childContextForField(e));null!=s&&(r[e]=s)}),{mapValue:{fields:r}}}function nZ(e){return"object"==typeof e&&null!==e&&("undefined"!=typeof Temporal&&"function"==typeof Temporal.Instant&&e instanceof Temporal.Instant||"Temporal.Instant"===e[Symbol.toStringTag]&&"bigint"==typeof e.t)}function n0(e){return!("object"!=typeof e||null===e||e instanceof Array||e instanceof Date||e instanceof er||e instanceof rH||e instanceof rK||e instanceof nL||e instanceof rW||e instanceof nU||nZ(e)||r$(e))}function n1(e,t,r){if(!n0(r)||!Y(r)){let n=X(r);throw"an object"===n?t.createError(e+" a custom object"):t.createError(e+" "+n)}}function n2(e,t,r){if((t=(0,u.m9)(t))instanceof rQ)return t._internalPath;if("string"==typeof t)return n4(e,t);throw n6("Field path arguments must be of type string or ",e,!1,void 0,r)}let n3=RegExp("[~\\*/\\[\\]]");function n4(e,t,r){if(t.search(n3)>=0)throw n6(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,e,!1,void 0,r);try{return new rQ(...t.split("."))._internalPath}catch(n){throw n6(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,e,!1,void 0,r)}}function n6(e,t,r,n,s){let i=n&&!n.isEmpty(),a=void 0!==s,o=`Function ${t}() called with invalid data`;r&&(o+=" (via `toFirestore()`)"),o+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${n}`),a&&(u+=` in document ${s}`),u+=")"),new O(P.INVALID_ARGUMENT,o+e+u)}function n9(e,t){return e.some(e=>e.isEqual(t))}function n5(e){return"function"==typeof e._readUserData}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n8{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let r=eW.empty();for(let n in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(n)){let s=this.optionDefinitions[n];if(n in e){let i;let a=e[n];s.nestedOptions&&Y(a)?i={mapValue:{fields:new n8(s.nestedOptions).getOptionsProto(t,a)}}:a&&(i=nX(a,t)??void 0),i&&r.set(q.fromServerFormat(s.serverName),i)}}return r}getOptionsProto(e,t,r){let n=this._getKnownOptions(t,e);if(r){let t=new Map(function(e,t){let r=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&r.push(t(e[n],n,e));return r}(r,(t,r)=>[q.fromServerFormat(r),void 0!==t?nX(t,e):null]));n.setAll(t)}return n.value.mapValue.fields??{}}}function n7(){return new nQ("serverTimestamp")}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function se(e){var t;return e instanceof sn?e:Y(e)?function(e,t){let r=[];for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)){let n=e[t];r.push(sh(t)),r.push(se(n))}return new sm("map",r,"map")}(e):e instanceof Array?(t="array",new sm("array",e.map(e=>se(e)),t)):sd(e,void 0)}function st(e){if(e instanceof sn)return e;if(e instanceof nU)return sh(e);if(Array.isArray(e))return sh(new nU(e));throw Error("Unsupported value: "+typeof e)}function sr(e){return"string"==typeof e?sl(e):se(e)}class sn{constructor(){this._protoValueType="ProtoValue"}add(e){return new sm("add",[this,se(e)],"add")}asBoolean(){if(this instanceof sf)return this;if(this instanceof sc)return new sg(this);if(this instanceof su)return new sy(this);if(this instanceof sm)return new sp(this);throw new O("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new sm("subtract",[this,se(e)],"subtract")}multiply(e){return new sm("multiply",[this,se(e)],"multiply")}divide(e){return new sm("divide",[this,se(e)],"divide")}mod(e){return new sm("mod",[this,se(e)],"mod")}equal(e){return new sm("equal",[this,se(e)],"equal").asBoolean()}notEqual(e){return new sm("not_equal",[this,se(e)],"notEqual").asBoolean()}lessThan(e){return new sm("less_than",[this,se(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new sm("less_than_or_equal",[this,se(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new sm("greater_than",[this,se(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new sm("greater_than_or_equal",[this,se(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){return new sm("array_concat",[this,...[e,...t].map(e=>se(e))],"arrayConcat")}arrayContains(e){return new sm("array_contains",[this,se(e)],"arrayContains").asBoolean()}arrayContainsAll(e){return new sm("array_contains_all",[this,Array.isArray(e)?new so(e.map(se),"arrayContainsAll"):e],"arrayContainsAll").asBoolean()}arrayContainsAny(e){return new sm("array_contains_any",[this,Array.isArray(e)?new so(e.map(se),"arrayContainsAny"):e],"arrayContainsAny").asBoolean()}arrayReverse(){return new sm("array_reverse",[this])}arrayLength(){return new sm("array_length",[this],"arrayLength")}equalAny(e){return new sm("equal_any",[this,Array.isArray(e)?new so(e.map(se),"equalAny"):e],"equalAny").asBoolean()}notEqualAny(e){return new sm("not_equal_any",[this,Array.isArray(e)?new so(e.map(se),"notEqualAny"):e],"notEqualAny").asBoolean()}exists(){return new sm("exists",[this],"exists").asBoolean()}charLength(){return new sm("char_length",[this],"charLength")}like(e){return new sm("like",[this,se(e)],"like").asBoolean()}regexContains(e){return new sm("regex_contains",[this,se(e)],"regexContains").asBoolean()}regexFind(e){return new sm("regex_find",[this,se(e)],"regexFind")}regexFindAll(e){return new sm("regex_find_all",[this,se(e)],"regexFindAll")}regexMatch(e){return new sm("regex_match",[this,se(e)],"regexMatch").asBoolean()}stringContains(e){return new sm("string_contains",[this,se(e)],"stringContains").asBoolean()}startsWith(e){return new sm("starts_with",[this,se(e)],"startsWith").asBoolean()}endsWith(e){return new sm("ends_with",[this,se(e)],"endsWith").asBoolean()}toLower(){return new sm("to_lower",[this],"toLower")}toUpper(){return new sm("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(se(e)),new sm("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(se(e)),new sm("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(se(e)),new sm("rtrim",t,"rtrim")}type(){return new sm("type",[this])}isType(e){return new sm("is_type",[this,sh(e)],"isType").asBoolean()}stringConcat(e,...t){return new sm("string_concat",[this,...[e,...t].map(se)],"stringConcat")}stringIndexOf(e){return new sm("string_index_of",[this,se(e)],"stringIndexOf")}stringRepeat(e){return new sm("string_repeat",[this,se(e)],"stringRepeat")}stringReplaceAll(e,t){return new sm("string_replace_all",[this,se(e),se(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new sm("string_replace_one",[this,se(e),se(t)],"stringReplaceOne")}concat(e,...t){return new sm("concat",[this,...[e,...t].map(se)],"concat")}reverse(){return new sm("reverse",[this],"reverse")}arrayFilter(e,t){return new sm("array_filter",[this,se(e),t],"arrayFilter")}arrayTransform(e,t){return new sm("array_transform",[this,se(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,r){return new sm("array_transform",[this,se(e),se(t),r],"arrayTransformWithIndex")}arraySlice(e,t){let r=[this,se(e)];return void 0!==t&&r.push(se(t)),new sm("array_slice",r,"arraySlice")}arrayFirst(){return new sm("array_first",[this],"arrayFirst")}arrayFirstN(e){return new sm("array_first_n",[this,se(e)],"arrayFirstN")}arrayLast(){return new sm("array_last",[this],"arrayLast")}arrayLastN(e){return new sm("array_last_n",[this,se(e)],"arrayLastN")}arrayMaximum(){return new sm("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new sm("maximum_n",[this,se(e)],"arrayMaximumN")}arrayMinimum(){return new sm("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new sm("minimum_n",[this,se(e)],"arrayMinimumN")}arrayIndexOf(e){return new sm("array_index_of",[this,se(e),se("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new sm("array_index_of",[this,se(e),se("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new sm("array_index_of_all",[this,se(e)],"arrayIndexOfAll")}byteLength(){return new sm("byte_length",[this],"byteLength")}ceil(){return new sm("ceil",[this])}floor(){return new sm("floor",[this])}abs(){return new sm("abs",[this])}exp(){return new sm("exp",[this])}mapGet(e){return new sm("map_get",[this,sh(e)],"mapGet")}mapSet(e,t,...r){return new sm("map_set",[this,se(e),se(t),...r.map(se)],"mapSet")}mapKeys(){return new sm("map_keys",[this],"mapKeys")}mapValues(){return new sm("map_values",[this],"mapValues")}mapEntries(){return new sm("map_entries",[this],"mapEntries")}getField(e){return new sm("get_field",[this,se(e)],"get_field")}count(){return ss._create("count",[this],"count")}sum(){return ss._create("sum",[this],"sum")}average(){return ss._create("average",[this],"average")}minimum(){return ss._create("minimum",[this],"minimum")}maximum(){return ss._create("maximum",[this],"maximum")}first(){return ss._create("first",[this],"first")}last(){return ss._create("last",[this],"last")}arrayAgg(){return ss._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return ss._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return ss._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){return new sm("maximum",[this,...[e,...t].map(se)],"logicalMaximum")}logicalMinimum(e,...t){return new sm("minimum",[this,...[e,...t].map(se)],"minimum")}vectorLength(){return new sm("vector_length",[this],"vectorLength")}cosineDistance(e){return new sm("cosine_distance",[this,st(e)],"cosineDistance")}dotProduct(e){return new sm("dot_product",[this,st(e)],"dotProduct")}euclideanDistance(e){return new sm("euclidean_distance",[this,st(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new sm("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new sm("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new sm("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new sm("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new sm("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new sm("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new sm("timestamp_add",[this,se(e),se(t)],"timestampAdd")}timestampSubtract(e,t){return new sm("timestamp_subtract",[this,se(e),se(t)],"timestampSubtract")}timestampDiff(e,t){return new sm("timestamp_diff",[this,sr(e),se(t)],"timestampDiff")}timestampExtract(e,t){let r=[this,se(e)];return t&&r.push(se(t)),new sm("timestamp_extract",r,"timestampExtract")}documentId(){return new sm("document_id",[this],"documentId")}parent(){return new sm("parent",[this],"parent")}substring(e,t){let r=se(e);return new sm("substring",void 0===t?[this,r]:[this,r,se(t)],"substring")}arrayGet(e){return new sm("array_get",[this,se(e)],"arrayGet")}isError(){return new sm("is_error",[this],"isError").asBoolean()}ifError(e){let t=new sm("if_error",[this,se(e)],"ifError");return e instanceof sf?t.asBoolean():t}isAbsent(){return new sm("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new sm("map_remove",[this,se(e)],"mapRemove")}mapMerge(e,...t){return new sm("map_merge",[this,se(e),...t.map(se)],"mapMerge")}pow(e){return new sm("pow",[this,se(e)])}trunc(e){return void 0===e?new sm("trunc",[this]):new sm("trunc",[this,se(e)],"trunc")}round(e){return void 0===e?new sm("round",[this]):new sm("round",[this,se(e)],"round")}collectionId(){return new sm("collection_id",[this])}length(){return new sm("length",[this])}ln(){return new sm("ln",[this])}sqrt(){return new sm("sqrt",[this])}stringReverse(){return new sm("string_reverse",[this])}ifAbsent(e){return new sm("if_absent",[this,se(e)],"ifAbsent")}ifNull(e){return new sm("if_null",[this,se(e)],"ifNull")}coalesce(e,...t){return new sm("coalesce",[this,se(e),...t.map(se)],"coalesce")}join(e){return new sm("join",[this,se(e)],"join")}log10(){return new sm("log10",[this])}arraySum(){return new sm("sum",[this])}split(e){return new sm("split",[this,se(e)])}timestampTruncate(e,t){let r=[this,se(e)];return t&&r.push(se(t)),new sm("timestamp_trunc",r)}ascending(){return new sw(sr(this),"ascending","ascending")}descending(){return new sw(sr(this),"descending","descending")}as(e){return new sa(this,e,"as")}}class ss{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,r){let n=new ss(e,t);return n._methodName=r,n}as(e){return new si(this,e,"as")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}}class si{constructor(e,t,r){this.aggregate=e,this.alias=t,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}}class sa{constructor(e,t,r){this.expr=e,this.alias=t,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class so extends sn{constructor(e,t){super(),this.cr=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.cr.map(t=>t._toProto(e))}}}_readUserData(e){this.cr.forEach(t=>t._readUserData(e))}}class su extends sn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new sm("geo_distance",[this,se(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function sl(e){var t;return t="field",new su("string"==typeof e?U===e?new rQ(U)._internalPath:n2("field",e):e._internalPath,t)}class sc extends sn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new sc(e,void 0);return t._protoValue=e,t}_toProto(e){return b(void 0!==this._protoValue,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){var t,r,n,s,i,a,o;e=this._methodName?e.contextWith({methodName:this._methodName}):e,"object"==typeof(t=this._protoValue)&&null!==t&&("nullValue"in t&&(null===t.nullValue||"NULL_VALUE"===t.nullValue)||"booleanValue"in t&&(null===t.booleanValue||"boolean"==typeof t.booleanValue)||"integerValue"in t&&(null===t.integerValue||"number"==typeof t.integerValue||"string"==typeof t.integerValue)||"doubleValue"in t&&(null===t.doubleValue||"number"==typeof t.doubleValue)||"timestampValue"in t&&(null===t.timestampValue||"object"==typeof(r=t.timestampValue)&&null!==r&&"seconds"in r&&(null===r.seconds||"number"==typeof r.seconds||"string"==typeof r.seconds)&&"nanos"in r&&(null===r.nanos||"number"==typeof r.nanos))||"stringValue"in t&&(null===t.stringValue||"string"==typeof t.stringValue)||"bytesValue"in t&&(null===t.bytesValue||t.bytesValue instanceof Uint8Array)||"referenceValue"in t&&(null===t.referenceValue||"string"==typeof t.referenceValue)||"geoPointValue"in t&&(null===t.geoPointValue||"object"==typeof(n=t.geoPointValue)&&null!==n&&"latitude"in n&&(null===n.latitude||"number"==typeof n.latitude)&&"longitude"in n&&(null===n.longitude||"number"==typeof n.longitude))||"arrayValue"in t&&(null===t.arrayValue||"object"==typeof(s=t.arrayValue)&&null!==s&&!(!("values"in s)||null!==s.values&&!Array.isArray(s.values)))||"mapValue"in t&&(null===t.mapValue||"object"==typeof(i=t.mapValue)&&null!==i&&!(!("fields"in i)||null!==i.fields&&!Y(i.fields)))||"fieldReferenceValue"in t&&(null===t.fieldReferenceValue||"string"==typeof t.fieldReferenceValue)||"functionValue"in t&&(null===t.functionValue||"object"==typeof(a=t.functionValue)&&null!==a&&!(!("name"in a)||null!==a.name&&"string"!=typeof a.name||!("args"in a)||null!==a.args&&!Array.isArray(a.args)))||"pipelineValue"in t&&(null===t.pipelineValue||"object"==typeof(o=t.pipelineValue)&&null!==o&&!(!("stages"in o)||null!==o.stages&&!Array.isArray(o.stages))))||(this._protoValue=nX(this.value,e))}}function sh(e,t){return sd(e,"constant")}function sd(e,t){let r=new sc(e,t);return"boolean"==typeof e?new sg(r):r}class sm extends sn{constructor(e,t,r,n){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,void 0!==r&&(this._methodName=r),void 0!==n&&(this._options=n)}get _optionsUtil(){return new n8({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class sf extends sn{get _methodName(){return this._expr._methodName}countIf(){return ss._create("count_if",[this],"countIf")}not(){return new sm("not",[this],"not").asBoolean()}conditional(e,t){return new sm("conditional",[this,e,t],"conditional")}ifError(e){let t=se(e),r=new sm("if_error",[this,t],"ifError");return t instanceof sf?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class sp extends sf{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class sg extends sf{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class sy extends sf{constructor(e){super(),this._expr=e,this.expressionType="Field"}}class sw{constructor(e,t,r){this.expr=e,this.direction=t,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:rG(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sv{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class s_ extends sv{get _name(){return"add_fields"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[rz(e,this.fields)]}}_readUserData(e){super._readUserData(e),sL(this.fields,e)}}class sE extends sv{get _name(){return"aggregate"}get _optionsUtil(){return new n8({})}constructor(e,t,r){super(r),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[rz(e,this.accumulators),rz(e,this.groups)]}}_readUserData(e){super._readUserData(e),sL(this.groups,e),sL(this.accumulators,e)}}class sT extends sv{get _name(){return"distinct"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[rz(e,this.groups)]}}_readUserData(e){super._readUserData(e),sL(this.groups,e)}}class sx extends sv{get _name(){return"collection"}get _optionsUtil(){return new n8({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.hr=e.startsWith("/")?e:"/"+e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.hr}]}}_readUserData(e){super._readUserData(e)}}class sb extends sv{get _name(){return"collection_group"}get _optionsUtil(){return new n8({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class sN extends sv{get _name(){return"database"}get _optionsUtil(){return new n8({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class sS extends sv{get _name(){return"documents"}get _optionsUtil(){return new n8({})}constructor(e,t){if(super(t),!e||0===e.length)throw new O(P.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let r=e.map(e=>e.startsWith("/")?e:"/"+e),n=new Set(r);if(n.size!==r.length)throw new O(P.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.Tr=r,this.Pr=n}_toProto(e){return{...super._toProto(e),args:this.Tr.map(e=>({referenceValue:e}))}}_readUserData(e){super._readUserData(e)}}class sI extends sv{get _name(){return"where"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),sL(this.condition,e)}}class sC extends sv{get _name(){return"limit"}get _optionsUtil(){return new n8({})}constructor(e,t){b(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[eX(e,this.limit)]}}}class sV extends sv{get _name(){return"offset"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[eX(e,this.offset)]}}}class sA extends sv{get _name(){return"select"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[rz(e,this.selections)]}}_readUserData(e){super._readUserData(e),sL(this.selections,e)}}class sD extends sv{get _name(){return"sort"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),sL(this.orderings,e)}}class sk extends sv{get _name(){return"replace_with"}get _optionsUtil(){return new n8({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),rG(sk.Ir)]}}_readUserData(e){super._readUserData(e),sL(this.map,e)}}function sL(e,t){return n5(e)?e._readUserData(t):Array.isArray(e)?e.forEach(e=>e._readUserData(t)):e instanceof Map?e.forEach(e=>e._readUserData(t)):Object.values(e).forEach(e=>e._readUserData(t)),e}sk.Ir="full_replace";/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sR{constructor(e,t,r,n){this._db=e,this.userDataReader=t,this._userDataWriter=r,this.stages=n}Vr(e,t){let r=this.userDataReader.createContext(3,e);return n5(t)?t._readUserData(r):Array.isArray(t)?t.forEach(e=>e._readUserData(r)):t.forEach(e=>e._readUserData(r)),t}where(e){let t=this.stages.map(e=>e);return this.Vr("where",e),t.push(new sI(e,{})),new sR(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(e=>e);return t.push(new sC(e,{})),new sR(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let r=this.stages.map(e=>e);return"orderings"in e?r.push(new sD(this.Vr("sort",e.orderings),{})):r.push(new sD(this.Vr("sort",[e,...t]),{})),new sR(this._db,this.userDataReader,this._userDataWriter,r)}dr(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}}// Copyright 2024 Google LLC* @license
class sP{constructor(e,t,r){this.serializer=e,this.stages=t,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return sU(this)}getPipelineCollectionGroup(){return sM(this)}getPipelineCollectionId(){return function(e){switch(sO(e)){case"collection":return F.fromString(sU(e)).lastSegment();case"collection_group":return sM(e);default:return}}(this)}getPipelineDocuments(){return sF(this)}getPipelineFlavor(){var e;let t;return e=this,t="exact",e.stages.forEach((r,n)=>{r._name!==sT.name&&r._name!==sE.name||(t="keyless"),r._name===sA.name&&"exact"===t&&(t="augmented"),r._name===s_.name&&n<e.stages.length-1&&"exact"===t&&(t="augmented")}),t}getPipelineSourceType(){return sO(this)}}function sO(e){let t=e.stages[0];return t instanceof sx||t instanceof sb||t instanceof sN||t instanceof sS?t._name:"unknown"}function sU(e){if("collection"===sO(e))return e.stages[0].hr}function sM(e){if("collection_group"===sO(e))return e.stages[0].collectionId}function sF(e){if("documents"===sO(e))return e.stages[0].Tr}class sB{constructor(e,t){this.type=e,this.value=t}static mr(){return new sB("ERROR",void 0)}static pr(){return new sB("UNSET",void 0)}static gr(){return new sB("NULL",eS)}static newValue(e){return eq(e)?new sB("NULL",eS):e&&"booleanValue"in e?new sB("BOOLEAN",e):eU(e)?new sB("INT",e):eM(e)?new sB("DOUBLE",e):e&&"timestampValue"in e&&e.timestampValue?new sB("TIMESTAMP",e):e&&"stringValue"in e?new sB("STRING",e):e&&"bytesValue"in e?new sB("BYTES",e):e.referenceValue?new sB("REFERENCE",e):e.geoPointValue?new sB("GEO_POINT",e):eB(e)?new sB("ARRAY",e):eG(e)?new sB("VECTOR",e):ez(e)?new sB("MAP",e):new sB("ERROR",void 0)}yr(){return"ERROR"===this.type||"UNSET"===this.type}wr(){return"NULL"===this.type}}function sq(e){if(!e.yr())return e.value}function s$(e){return e instanceof sf?e._expr:e}function sz(e){if((e=s$(e))instanceof su)return new sG(e);if(e instanceof sc)return new sj(e);if(e instanceof so)return new sK(e);if(e instanceof sm){if("add"===e.name)return new sZ(e);if("subtract"===e.name)return new s0(e);if("multiply"===e.name)return new s1(e);if("divide"===e.name)return new s2(e);if("mod"===e.name)return new s3(e);if("and"===e.name)return new s4(e);if("equal"===e.name)return new ih(e);if("not_equal"===e.name)return new id(e);if("less_than"===e.name)return new im(e);if("less_than_or_equal"===e.name)return new ip(e);if("greater_than"===e.name)return new ig(e);if("greater_than_or_equal"===e.name)return new iy(e);if("array_concat"===e.name)return new iw(e);if("array_reverse"===e.name)return new iv(e);if("array_contains"===e.name)return new i_(e);if("array_contains_all"===e.name)return new iE(e);if("array_contains_any"===e.name)return new iT(e);if("array_length"===e.name)return new ix(e);if("array_element"===e.name)return new ib(e);if("equal_any"===e.name)return new s8(e);if("not_equal_any"===e.name)return new s7(e);if("is_nan"===e.name)return new ie(e);if("is_not_nan"===e.name)return new it(e);if("is_null"===e.name)return new ir(e);if("is_not_null"===e.name)return new is(e);if("is_error"===e.name)return new ii(e);if("exists"===e.name)return new ia(e);if("not"===e.name)return new s6(e);if("or"===e.name)return new s9(e);if("xor"===e.name)return new s5(e);if("conditional"===e.name)return new io(e);if("maximum"===e.name)return new iu(e);if("minimum"===e.name)return new il(e);if("reverse"===e.name)return new iN(e);if("replace_first"===e.name)return new iS(e);if("replace_all"===e.name)return new iI(e);if("char_length"===e.name)return new iC(e);if("byte_length"===e.name)return new iV(e);if("like"===e.name)return new iD(e);if("regex_contains"===e.name)return new ik(e);if("regex_match"===e.name)return new iL(e);if("string_contains"===e.name)return new iR(e);if("starts_with"===e.name)return new iP(e);if("ends_with"===e.name)return new iO(e);if("to_lower"===e.name)return new iU(e);if("to_upper"===e.name)return new iM(e);if("trim"===e.name)return new iF(e);if("string_concat"===e.name)return new iB(e);if("map_get"===e.name)return new iq(e);if("cosine_distance"===e.name)return new iz(e);if("dot_product"===e.name)return new iG(e);if("euclidean_distance"===e.name)return new ij(e);if("vector_length"===e.name)return new iK(e);if("unix_micros_to_timestamp"===e.name)return new i9(e);if("timestamp_to_unix_micros"===e.name)return new ae(e);if("unix_millis_to_timestamp"===e.name)return new i5(e);if("timestamp_to_unix_millis"===e.name)return new at(e);if("unix_seconds_to_timestamp"===e.name)return new i8(e);if("timestamp_to_unix_seconds"===e.name)return new ar(e);if("timestamp_add"===e.name)return new as(e);if("timestamp_subtract"===e.name)return new ai(e)}throw Error(`Unknown Expr : ${e}`)}class sG{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===U)return sB.newValue({referenceValue:rL(e.serializer,t.key)});if("__update_time__"===this.expr.fieldName)return sB.newValue({timestampValue:rC(e.serializer,t.version)});if("__create_time__"===this.expr.fieldName)return sB.newValue({timestampValue:rC(e.serializer,t.createTime)});let r=t.data.field(this.expr._fieldPath);return r?em(r)?sB.newValue(function(e,t){if("estimate"===e.serverTimestampBehavior)return{timestampValue:rC(e.serializer,tR.fromTimestamp(ep(t)))};if("previous"===e.serverTimestampBehavior){let e=ef(t);if(e)return e}return{nullValue:"NULL_VALUE"}}(e,r)):sB.newValue(r):sB.pr()}}class sj{constructor(e){this.expr=e}evaluate(e,t){return sB.newValue(this.expr._getValue())}}class sK{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.cr.map(r=>sz(r).evaluate(e,t));return r.some(e=>e.yr())?sB.mr():sB.newValue({arrayValue:{values:r.map(e=>e.value)}})}}function sQ(e){return eM(e)?Number(e.doubleValue):Number(e.integerValue)}function sW(e){return BigInt(e.integerValue)}let sH=BigInt("0x7fffffffffffffff"),sY=-BigInt("0x8000000000000000");class sX{constructor(e){this.expr=e}evaluate(e,t){b(this.expr.params.length>=2,24778);let r=sz(this.expr.params[0]).evaluate(e,t),n=sz(this.expr.params[1]).evaluate(e,t),s=this.br(r,n);for(let r of this.expr.params.slice(2)){let n=sz(r).evaluate(e,t);s=this.br(s,n)}return s}br(e,t){if(e.yr()||t.yr())return sB.mr();if(e.wr()||t.wr())return sB.gr();let r=e.value,n=t.value;if(!eM(r)&&!eU(r)||!eM(n)&&!eU(n))return sB.mr();if(eM(r)||eM(n)){let e=this.Sr(r,n);return e?sB.newValue(e):sB.mr()}if(eU(r)&&eU(n)){let e=this.vr(r,n);return void 0===e?sB.mr():"number"==typeof e?sB.newValue({doubleValue:e}):e<sY||e>sH?sB.mr():sB.newValue({integerValue:`${e}`})}return sB.mr()}}function sJ(e,t){return eV(e)!==eV(t)?"TYPE_MISMATCH":e$(e)||e$(t)?"NOT_EQ":eq(e)&&eq(t)?"EQ":eq(e)||eq(t)?"NULL":eB(e)&&eB(t)?function(e,t){if(e.values?.length!==t.values?.length)return"NOT_EQ";let r=!1;for(let n=0;n<(e.values?.length??0);n++){let s=e.values[n],i=t.values[n];switch(sJ(s,i)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":r=!0;break;default:T(44609,{Dr:s,Cr:i})}}return r?"NULL":"EQ"}(e.arrayValue,t.arrayValue):eG(e)&&eG(t)||ez(e)&&ez(t)?function(e,t){let r=e.fields||{},n=t.fields||{};if(z(r)!==z(n))return"NOT_EQ";let s=!1;for(let e in r)if(r.hasOwnProperty(e)){if(void 0===n[e])return"NOT_EQ";switch(sJ(r[e],n[e])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":s=!0}}return s?"NULL":"EQ"}(e.mapValue,t.mapValue):eA(e,t,{u:!1,i:!0,o:!0})?"EQ":"NOT_EQ"}class sZ extends sX{vr(e,t){return sW(e)+sW(t)}Sr(e,t){return{doubleValue:sQ(e)+sQ(t)}}}class s0 extends sX{constructor(e){super(e),this.expr=e}vr(e,t){return sW(e)-sW(t)}Sr(e,t){return{doubleValue:sQ(e)-sQ(t)}}}class s1 extends sX{constructor(e){super(e),this.expr=e}vr(e,t){return sW(e)*sW(t)}Sr(e,t){return{doubleValue:sQ(e)*sQ(t)}}}class s2 extends sX{constructor(e){super(e),this.expr=e}vr(e,t){let r=sW(t);if(r!==BigInt(0))return sW(e)/r}Sr(e,t){let r=sQ(t);return 0===r?{doubleValue:e_(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:sQ(e)/r}}}class s3 extends sX{constructor(e){super(e),this.expr=e}vr(e,t){let r=sW(t);if(r!==BigInt(0))return sW(e)%r}Sr(e,t){let r=sQ(t);if(0!==r)return{doubleValue:sQ(e)%r}}}class s4{constructor(e){this.expr=e}evaluate(e,t){let r=!1,n=!1;for(let s of this.expr.params){let i=sz(s).evaluate(e,t);switch(i.type){case"BOOLEAN":if(!i.value?.booleanValue)return sB.newValue(eC);break;case"NULL":n=!0;break;default:r=!0}}return r?sB.mr():n?sB.gr():sB.newValue(eI)}}class s6{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,9634);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return sB.newValue({booleanValue:!r.value?.booleanValue});case"NULL":return sB.gr();default:return sB.mr()}}}class s9{constructor(e){this.expr=e}evaluate(e,t){let r=!1,n=!1;for(let s of this.expr.params){let i=sz(s).evaluate(e,t);switch(i.type){case"BOOLEAN":if(i.value?.booleanValue)return sB.newValue(eI);break;case"NULL":n=!0;break;default:r=!0}}return r?sB.mr():n?sB.gr():sB.newValue(eC)}}class s5{constructor(e){this.expr=e}evaluate(e,t){let r=!1,n=!1;for(let s of this.expr.params){let i=sz(s).evaluate(e,t);switch(i.type){case"BOOLEAN":r=s5.xor(r,!!i.value?.booleanValue);break;case"NULL":n=!0;break;default:return sB.mr()}}return n?sB.gr():sB.newValue({booleanValue:r})}static xor(e,t){return(e||t)&&!(e&&t)}}class s8{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,55094);let r=!1,n=sz(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return sB.mr()}let s=sz(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return sB.mr()}if(r)return sB.gr();for(let e of s.value?.arrayValue?.values??[])switch(eq(n.value)&&eq(e)?"EQ":sJ(n.value,e)){case"EQ":return sB.newValue(eI);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:T(44608,{value:n.value,candidate:e})}return r?sB.gr():sB.newValue(eC)}}class s7{constructor(e){this.expr=e}evaluate(e,t){return new s6(new sm("not",[new sm("equal_any",this.expr.params)])).evaluate(e,t)}}class ie{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,23322);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return sB.newValue(eC);case"DOUBLE":return sB.newValue({booleanValue:isNaN(sQ(r.value))});case"NULL":return sB.gr();default:return sB.mr()}}}class it{constructor(e){this.expr=e}evaluate(e,t){return b(1===this.expr.params.length,50406),new s6(new sm("not",[new sm("is_nan",this.expr.params)])).evaluate(e,t)}}class ir{constructor(e){this.expr=e}evaluate(e,t){switch(b(1===this.expr.params.length,23123),sz(this.expr.params[0]).evaluate(e,t).type){case"NULL":return sB.newValue(eI);case"UNSET":case"ERROR":return sB.mr();default:return sB.newValue(eC)}}}class is{constructor(e){this.expr=e}evaluate(e,t){return b(1===this.expr.params.length,23167),new s6(new sm("not",[new sm("is_null",this.expr.params)])).evaluate(e,t)}}class ii{constructor(e){this.expr=e}evaluate(e,t){return b(1===this.expr.params.length,5228),"ERROR"===sz(this.expr.params[0]).evaluate(e,t).type?sB.newValue(eI):sB.newValue(eC)}}class ia{constructor(e){this.expr=e}evaluate(e,t){switch(b(1===this.expr.params.length,6877),sz(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return sB.mr();case"UNSET":return sB.newValue(eC);default:return sB.newValue(eI)}}}class io{constructor(e){this.expr=e}evaluate(e,t){b(3===this.expr.params.length,11706);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return r.value?.booleanValue?sz(this.expr.params[1]).evaluate(e,t):sz(this.expr.params[2]).evaluate(e,t);case"NULL":return sz(this.expr.params[2]).evaluate(e,t);default:return sB.mr()}}}class iu{constructor(e){this.expr=e}evaluate(e,t){let r;for(let n of this.expr.params.map(r=>sz(r).evaluate(e,t)))switch(n.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=void 0===r||ek(n.value,r.value)>0?n:r}return void 0===r?sB.gr():r}}class il{constructor(e){this.expr=e}evaluate(e,t){let r;for(let n of this.expr.params.map(r=>sz(r).evaluate(e,t)))switch(n.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=void 0===r||0>ek(n.value,r.value)?n:r}return void 0===r?sB.gr():r}}class ic{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,31033,`${this.expr.name}() function should have exactly 2 params`);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return sB.mr()}let n=sz(this.expr.params[1]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return sB.mr()}return this.Fr(r,n)}}class ih extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){if(e.wr()&&t.wr())return sB.newValue(eI);if(e.wr()||t.wr()||e$(e.value)||e$(t.value)||eV(e.value)!==eV(t.value))return sB.newValue(eC);switch(sJ(e.value,t.value)){case"EQ":return sB.newValue(eI);case"NOT_EQ":return sB.newValue(eC);case"NULL":return sB.gr();default:T(44615,{left:e,right:t})}}}class id extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){switch(sJ(e.value,t.value)){case"EQ":return sB.newValue(eC);case"NOT_EQ":case"TYPE_MISMATCH":return sB.newValue(eI);case"NULL":return sB.gr();default:T(44614,{left:e,right:t})}}}class im extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){return eV(e.value)!==eV(t.value)||e$(e.value)||e$(t.value)?sB.newValue(eC):sB.newValue({booleanValue:0>ek(e.value,t.value)})}}class ip extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){return eV(e.value)!==eV(t.value)||e$(e.value)||e$(t.value)?sB.newValue(eC):"EQ"===sJ(e.value,t.value)?sB.newValue(eI):sB.newValue({booleanValue:0>ek(e.value,t.value)})}}class ig extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){return eV(e.value)!==eV(t.value)||e$(e.value)||e$(t.value)?sB.newValue(eC):sB.newValue({booleanValue:ek(e.value,t.value)>0})}}class iy extends ic{constructor(e){super(e),this.expr=e}Fr(e,t){return eV(e.value)!==eV(t.value)||e$(e.value)||e$(t.value)?sB.newValue(eC):"EQ"===sJ(e.value,t.value)?sB.newValue(eI):sB.newValue({booleanValue:ek(e.value,t.value)>0})}}class iw{constructor(e){this.expr=e}evaluate(e,t){throw Error("Unimplemented")}}class iv{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,216);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return sB.gr();case"ARRAY":{let e=r.value.arrayValue?.values??[];return sB.newValue({arrayValue:{values:[...e].reverse()}})}default:return sB.mr()}}}class i_{constructor(e){this.expr=e}evaluate(e,t){return b(2===this.expr.params.length,52884),new s8(new sm("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}}class iE{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,1392);let r=!1,n=sz(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ARRAY":break;case"NULL":r=!0;break;default:return sB.mr()}let s=sz(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return sB.mr()}if(r)return sB.gr();let i=s.value?.arrayValue?.values??[],a=n.value?.arrayValue?.values??[];for(let e of i){let t=!1;for(let n of(r=!1,a)){switch(eq(e)&&eq(n)?"EQ":sJ(e,n)){case"EQ":t=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:T(44613,{value:n,search:e})}if(t)break}if(!t)return sB.newValue(eC)}return sB.newValue(eI)}}class iT{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,2680);let r=!1,n=sz(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ARRAY":break;case"NULL":r=!0;break;default:return sB.mr()}let s=sz(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return sB.mr()}if(r)return sB.gr();let i=s.value?.arrayValue?.values??[];for(let e of n.value?.arrayValue?.values??[])for(let t of i)switch(eq(e)&&eq(t)?"EQ":sJ(e,t)){case"EQ":return sB.newValue(eI);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:T(60403,{value:e,search:t})}return r?sB.gr():sB.newValue(eC)}}class ix{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,38605);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return sB.gr();case"ARRAY":return sB.newValue({integerValue:`${r.value?.arrayValue?.values?.length??0}`});default:return sB.mr()}}}class ib{constructor(e){this.expr=e}evaluate(e,t){throw Error("Unimplemented")}}class iN{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,1508);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return sB.gr();case"BYTES":{let e=r.value?.bytesValue;if("string"==typeof e){let t=es.fromBase64String(e).toUint8Array();return t.reverse(),sB.newValue({bytesValue:es.fromUint8Array(t).toBase64()})}return sB.newValue({bytesValue:new Uint8Array(e).reverse()})}case"STRING":{let e=r.value?.stringValue,t=Array.from(new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(e),e=>e.segment).reverse();return sB.newValue({stringValue:t.join("")})}default:return sB.mr()}}}class iS{constructor(e){this.expr=e}evaluate(e,t){throw Error("Unimplemented")}}class iI{constructor(e){this.expr=e}evaluate(e,t){throw Error("Unimplemented")}}class iC{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,19400);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return sB.gr();case"STRING":{let e=function(e){let t=0;for(let r=0;r<e.length;r++){let n=e.codePointAt(r);if(void 0===n)return;if(n<=65535){if(n>=55296&&n<=57343){if(n<=56319){let n=e.codePointAt(r+1);void 0!==n&&n>=56320&&n<=57343?(t+=1,r++):t+=1}else t+=1}else t+=1}else{if(!(n<=1114111))return;t+=1,r++}}return t}(r.value.stringValue);return void 0===e?sB.mr():sB.newValue({integerValue:e})}default:return sB.mr()}}}class iV{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,8486);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BYTES":{let e=r.value?.bytesValue;return"string"==typeof e?sB.newValue({integerValue:es.fromBase64String(e).toUint8Array().length}):sB.newValue({integerValue:new Uint8Array(e).length})}case"STRING":{let e=function(e){let t=0;for(let r=0;r<e.length;r++){let n=e.codePointAt(r);if(void 0===n)return;if(n>=55296&&n<=57343){if(!(n<=56319))return;{let n=e.codePointAt(r+1);if(void 0===n||!(n>=56320&&n<=57343))return;t+=4,r++}}else if(n<=127)t+=1;else if(n<=2047)t+=2;else if(n<=65535)t+=3;else{if(!(n<=1114111))return;t+=4,r++}}return t}(r.value?.stringValue);return void 0===e?sB.mr():sB.newValue({integerValue:e})}case"NULL":return sB.gr();default:return sB.mr()}}}class iA{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1,n=sz(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":break;case"NULL":r=!0;break;default:return sB.mr()}let s=sz(this.expr.params[1]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return sB.mr()}return r?sB.gr():this.Or(n.value?.stringValue,s.value?.stringValue)}}class iD extends iA{Or(e,t){try{let r=function(e){let t="";for(let r=0;r<e.length;r++){let n=e.charAt(r);switch(n){case"_":t+=".";break;case"%":t+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":t+="\\"+n;break;default:t+=n}}return"^"+t+"$"}(t),n=d.n_.compile(r);return sB.newValue({booleanValue:n.matches(e)})}catch(e){return _(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${e}`),sB.mr()}}}class ik extends iA{Or(e,t){try{let r=d.n_.compile(t);return sB.newValue({booleanValue:r.test(e)})}catch(e){return _(`Invalid regex pattern found in regex_contains: ${t}, returning error`),sB.mr()}}}class iL extends iA{Or(e,t){try{return sB.newValue({booleanValue:d.n_.compile(t).matches(e)})}catch(e){return _(`Invalid regex pattern found in regex_match: ${t}, returning error`),sB.mr()}}}class iR extends iA{Or(e,t){return sB.newValue({booleanValue:e.includes(t)})}}class iP extends iA{Or(e,t){return sB.newValue({booleanValue:e.startsWith(t)})}}class iO extends iA{Or(e,t){return sB.newValue({booleanValue:e.endsWith(t)})}}class iU{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,29079);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return sB.newValue({stringValue:r.value?.stringValue?.toLowerCase()});case"NULL":return sB.gr();default:return sB.mr()}}}class iM{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,60487);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return sB.newValue({stringValue:r.value?.stringValue?.toUpperCase()});case"NULL":return sB.gr();default:return sB.mr()}}}class iF{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,28544);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return sB.newValue({stringValue:r.value?.stringValue?.trim()});case"NULL":return sB.gr();default:return sB.mr()}}}class iB{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(r=>sz(r).evaluate(e,t)),n="",s=!1;for(let e of r)switch(e.type){case"STRING":n+=e.value.stringValue;break;case"NULL":s=!0;break;default:return sB.mr()}return s?sB.gr():sB.newValue({stringValue:n})}}class iq{constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,4483);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"UNSET":return sB.pr();case"MAP":break;default:return sB.mr()}let n=sz(this.expr.params[1]).evaluate(e,t);if("STRING"!==n.type)return sB.mr();let s=r.value?.mapValue?.fields?.[n.value?.stringValue];return void 0===s?sB.pr():sB.newValue(s)}}class i${constructor(e){this.expr=e}evaluate(e,t){b(2===this.expr.params.length,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1,n=sz(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":break;case"NULL":r=!0;break;default:return sB.mr()}let s=sz(this.expr.params[1]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return sB.mr()}if(r)return sB.gr();let i=ej(n.value),a=ej(s.value);if(void 0===i||void 0===a||i.values?.length!==a.values?.length)return sB.mr();let o=this.Mr(i,a);return void 0===o||isNaN(o)?sB.mr():sB.newValue({doubleValue:o})}}class iz extends i${Mr(e,t){let r=e?.values??[],n=t?.values??[];if(0===r.length)return;let s=0,i=0,a=0;for(let e=0;e<r.length;e++){if(!eF(r[e])||!eF(n[e]))return;let t=sQ(r[e]),o=sQ(n[e]);s+=t*o,i+=t*t,a+=o*o}let o=Math.sqrt(i)*Math.sqrt(a);if(0!==o)return 1-Math.max(-1,Math.min(1,s/o))}}class iG extends i${Mr(e,t){let r=e?.values??[],n=t?.values??[];if(0===r.length)return 0;let s=0;for(let e=0;e<r.length;e++){if(!eF(r[e])||!eF(n[e]))return;s+=sQ(r[e])*sQ(n[e])}return s}}class ij extends i${Mr(e,t){let r=e?.values??[],n=t?.values??[];if(0===r.length)return 0;let s=0;for(let e=0;e<r.length;e++){if(!eF(r[e])||!eF(n[e]))return;s+=Math.pow(sQ(r[e])-sQ(n[e]),2)}return Math.sqrt(s)}}class iK{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,39044);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":{let e=ej(r.value);return sB.newValue({integerValue:e?.values?.length??0})}case"NULL":return sB.gr();default:return sB.mr()}}}let iQ=BigInt(-62135596800),iW=BigInt(253402300799),iH=BigInt(1e3),iY=BigInt(1e6),iX=iQ*iH,iJ=iW*iH+BigInt(999),iZ=iQ*iY,i0=iW*iY+BigInt(999999);function i1(e){return e>=iZ&&e<=i0}function i2(e,t){let r=BigInt(e);return!(r<iQ||r>iW)&&!(t<0||t>=1e9)&&(r!==iQ||0===t)&&!(r===iW&&t>999999999)}function i3(e,t){return t<0?{seconds:e-1,nanos:t+1e9}:{seconds:e,nanos:t}}function i4(e){return BigInt(e.seconds)*iY+BigInt(Math.trunc(e.nanoseconds/1e3))}class i6{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,49262,`${this.expr.name}() function should have exactly one parameter`);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return sB.gr();default:return sB.mr()}}}class i9 extends i6{toTimestamp(e){if(!i1(e))return sB.mr();let t=Number(e/iY),r=Number(e%iY*BigInt(1e3)),n=i3(t,r);return i2(t=n.seconds,r=n.nanos)?sB.newValue({timestampValue:{seconds:t,nanos:r}}):sB.mr()}}class i5 extends i6{toTimestamp(e){if(!(e>=iX&&e<=iJ))return sB.mr();let t=Number(e/iH),r=Number(e%iH*BigInt(1e6)),n=i3(t,r);return i2(t=n.seconds,r=n.nanos)?sB.newValue({timestampValue:{seconds:t,nanos:r}}):sB.mr()}}class i8 extends i6{toTimestamp(e){if(!(e>=iQ&&e<=iW))return sB.mr();let t=Number(e);return sB.newValue({timestampValue:{seconds:t,nanos:0}})}}class i7{constructor(e){this.expr=e}evaluate(e,t){b(1===this.expr.params.length,1265,`${this.expr.name}() function should have exactly one parameter`);let r=sz(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":return sB.gr();default:return sB.mr()}let n=rS(r.value.timestampValue);return i2(n.seconds,n.nanoseconds)?this.Nr(n):sB.mr()}}class ae extends i7{Nr(e){let t=i4(e);return i1(t)?sB.newValue({integerValue:`${t.toString()}`}):sB.mr()}}class at extends i7{Nr(e){let t=i4(e),r=t/BigInt(1e3),n=t%BigInt(1e3);return r>BigInt(0)||n===BigInt(0)?sB.newValue({integerValue:r.toString()}):sB.newValue({integerValue:(r-BigInt(1)).toString()})}}class ar extends i7{Nr(e){let t=BigInt(e.seconds);return t>=iQ&&t<=iW?sB.newValue({integerValue:t.toString()}):sB.mr()}}class an{constructor(e){this.expr=e}evaluate(e,t){let r,n;b(3===this.expr.params.length,2775,`${this.expr.name}() function should have exactly 3 parameters`);let s=!1,i=sz(this.expr.params[0]).evaluate(e,t);switch(i.type){case"TIMESTAMP":break;case"NULL":s=!0;break;default:return sB.mr()}let a=sz(this.expr.params[1]).evaluate(e,t);switch(a.type){case"STRING":if(void 0===(r=function(e){switch(e){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}}(a.value.stringValue)))return sB.mr();break;case"NULL":s=!0;break;default:return sB.mr()}let o=sz(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":s=!0;break;default:return sB.mr()}if(s)return sB.gr();let u=BigInt(o.value.integerValue);try{switch(r){case"microsecond":n=u;break;case"millisecond":n=u*BigInt(1e3);break;case"second":n=u*BigInt(1e6);break;case"minute":n=u*BigInt(6e7);break;case"hour":n=u*BigInt(36e8);break;case"day":n=u*BigInt(864e8);break;default:return sB.mr()}if("microsecond"!==r&&u!==BigInt(0)&&n/u!==BigInt(this.Lr(r)))return sB.mr()}catch(e){return _(`Error during timestamp arithmetic: ${e}`),sB.mr()}let l=rS(i.value.timestampValue);if(!i2(l.seconds,l.nanoseconds))return sB.mr();let c=i4(l),h=this.Br(c,n);if(!i1(h))return sB.mr();let d=Number(h/iY),m=h%iY,f=Number((m<0?m+iY:m)*BigInt(1e3)),p=m<0?d-1:d;return i2(p,f)?sB.newValue({timestampValue:{seconds:p,nanos:f}}):sB.mr()}Lr(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class as extends an{Br(e,t){return e+t}}class ai extends an{Br(e,t){return e-t}}function aa(e){if((e=s$(e))instanceof su)return`fld(${e.fieldName})`;if(e instanceof sc){var t;return`cst(${null===(t=e.value)?"null":"number"==typeof t?t.toString():"string"==typeof t?`"${t}"`:t instanceof nL?`ref(${t.path})`:t instanceof nU?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})`}if(e instanceof sm)return`fn(${e.name},[${e.params.map(aa).join(",")}])`;if("ListOfExpressions"===e.expressionType)return`list([${e.cr.map(aa).join(",")}])`;throw Error(`Unrecognized expr ${JSON.stringify(e,null,2)}`)}function ao(e){return`${Array.from(e.entries()).sort().map(([e,t])=>`${e}=${aa(t)}`).join(",")}`}function au(e){return e.stages.map(e=>(function(e){if(e instanceof s_)return`${e._name}(${ao(e.fields)})`;if(e instanceof sE){let t=`${e._name}(${ao(e.accumulators)})`;return e.groups.size>0&&(t+=`grouping(${ao(e.groups)})`),t}if(e instanceof sT)return`${e._name}(${ao(e.groups)})`;if(e instanceof sx)return`${e._name}(${e.hr})`;if(e instanceof sb)return`${e._name}(${e.collectionId})`;if(e instanceof sN)return`${e._name}()`;if(e instanceof sS)return`${e._name}(${e.Tr.sort()})`;if(e instanceof sI)return`${e._name}(${aa(e.condition)})`;if(e instanceof sC)return`${e._name}(${e.limit})`;if(e instanceof sD)return`${e._name}(${e.orderings.map(e=>`${aa(e.expr)}${e.direction}`).join(",")})`;throw Error(`Unrecognized stage ${e._name}`)})(e)).join("|")}function al(e){return e instanceof sP}function ac(e){return al(e)?au(e):t0(e)}function ah(e){return al(e)?au(e):`${tB(tW(e))}|lt:${e.limitType}`}function ad(e,t){return e instanceof sP&&t instanceof sP?au(e)===au(t):!(e instanceof sP&&!(t instanceof sP)||!(e instanceof sP)&&t instanceof sP)&&tq(tW(e),tW(t))&&e.limitType===t.limitType}function am(e){return t$(e)?au(e):tB(e)}function af(e,t){return e instanceof sP&&t instanceof sP?au(e)===au(t):!(e instanceof sP&&!(t instanceof sP)||!(e instanceof sP)&&t instanceof sP)&&tq(e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ap{constructor(e,t,r,n){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=n}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let t=0;t<this.mutations.length;t++){let s=this.mutations[t];if(s.key.isEqual(e.key)){var n;n=r[t],s instanceof tc?function(e,t,r){let n=e.value.clone(),s=tm(e.fieldTransforms,t,r.transformResults);n.setAll(s),t.convertToFoundDocument(r.version,n).setHasCommittedMutations()}(s,e,n):s instanceof th?function(e,t,r){if(!ti(e.precondition,t))return void t.convertToUnknownDocument(r.version);let n=tm(e.fieldTransforms,t,r.transformResults),s=t.data;s.setAll(td(e)),s.setAll(n),t.convertToFoundDocument(r.version,s).setHasCommittedMutations()}(s,e,n):function(e,t,r){t.convertToNoDocument(r.version).setHasCommittedMutations()}(0,e,n)}}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=tu(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=tu(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=re();return this.mutations.forEach(n=>{let s=e.get(n.key),i=s.overlayedDocument,a=this.applyToLocalView(i,s.mutatedFields),o=to(i,a=t.has(n.key)?null:a);null!==o&&r.set(n.key,o),i.isValidDocument()||i.convertToNoDocument(tR.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),rn())}isEqual(e){return this.batchId===e.batchId&&V(this.mutations,e.mutations,(e,t)=>tl(e,t))&&V(this.baseMutations,e.baseMutations,(e,t)=>tl(e,t))}}class ag{constructor(e,t,r,n){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=n}static from(e,t,r){b(e.mutations.length===r.length,58842,{Ur:e.mutations.length,kr:r.length});let n=rt,s=e.mutations;for(let e=0;e<s.length;e++)n=n.insert(s[e].key,r[e].version);return new ag(e,t,r,n)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ay{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return null!==e&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aw{constructor(e,t,r,n,s=tR.min(),i=tR.min(),a=es.EMPTY_BYTE_STRING,o=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=n,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=i,this.resumeToken=a,this.expectedCount=o}withSequenceNumber(e){return new aw(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new aw(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new aw(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new aw(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class av{constructor(e){this.$r=e}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a_{constructor(){}ei(e,t){this.ti(e,t),t.ni()}ti(e,t){if("nullValue"in e)this.ri(t,5);else if("booleanValue"in e)this.ri(t,10),t.ii(e.booleanValue?1:0);else if("integerValue"in e)this.ri(t,15),t.ii(eo(e.integerValue));else if("doubleValue"in e){let r=eo(e.doubleValue);isNaN(r)?this.ri(t,13):(this.ri(t,15),e_(r)?t.ii(0):t.ii(r))}else if("timestampValue"in e){let r=e.timestampValue;this.ri(t,20),"string"==typeof r&&(r=ea(r)),t.si(`${r.seconds||""}`),t.ii(r.nanos||0)}else if("stringValue"in e)this._i(e.stringValue,t),this.oi(t);else if("bytesValue"in e)this.ri(t,30),t.ai(eu(e.bytesValue)),this.oi(t);else if("referenceValue"in e)this.ui(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.ri(t,45),t.ii(r.latitude||0),t.ii(r.longitude||0)}else"mapValue"in e?eQ(e)?this.ri(t,Number.MAX_SAFE_INTEGER):eG(e)?this.ci(e.mapValue,t):(this.li(e.mapValue,t),this.oi(t)):"arrayValue"in e?(this.Ei(e.arrayValue,t),this.oi(t)):T(19022,{hi:e})}_i(e,t){this.ri(t,25),this.Ti(e,t)}Ti(e,t){t.si(e)}li(e,t){let r=e.fields||{};for(let e of(this.ri(t,55),Object.keys(r)))this._i(e,t),this.ti(r[e],t)}ci(e,t){let r=e.fields||{};this.ri(t,53);let n=r[eN].arrayValue?.values?.length||0;this.ri(t,15),t.ii(eo(n)),this._i(eN,t),this.ti(r[eN],t)}Ei(e,t){let r=e.values||[];for(let e of(this.ri(t,50),r))this.ti(e,t)}ui(e,t){this.ri(t,37),K.fromName(e).path.forEach(e=>{this.ri(t,60),this.Ti(e,t)})}ri(e,t){e.ii(t)}oi(e){e.ii(2)}}a_.Pi=new a_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aE{constructor(){this.Zi=new aT}addToCollectionParentIndex(e,t){return this.Zi.add(t),nT.resolve()}getCollectionParents(e,t){return nT.resolve(this.Zi.getEntries(t))}addFieldIndex(e,t){return nT.resolve()}deleteFieldIndex(e,t){return nT.resolve()}deleteAllFieldIndexes(e){return nT.resolve()}createTargetIndexes(e,t){return nT.resolve()}getDocumentsMatchingTarget(e,t){return nT.resolve(null)}getIndexType(e,t){return nT.resolve(0)}getFieldIndexes(e,t){return nT.resolve([])}getNextCollectionGroupToUpdate(e){return nT.resolve(null)}getMinOffset(e,t){return nT.resolve(tU.min())}getMinOffsetFromCollectionGroup(e,t){return nT.resolve(tU.min())}updateCollectionGroup(e,t,r){return nT.resolve()}updateIndexEntries(e,t){return nT.resolve()}}class aT{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),n=this.index[t]||new L(F.comparator),s=!n.has(r);return this.index[t]=n.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),n=this.index[t];return n&&n.has(r)}getEntries(e){return(this.index[e]||new L(F.comparator)).toArray()}}new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ax{constructor(e){this.ys=e}next(){return this.ys+=2,this.ys}static ws(){return new ax(0)}static bs(){return new ax(-1)}}// Copyright 2024 Google LLC* @license
function ab(e,t){let r=t;for(let t of e.stages)r=function(e,t,r){if(t instanceof sx)return r.filter(e=>e.isFoundDocument()&&`/${e.key.getCollectionPath().canonicalString()}`===t.hr);if(t instanceof sI)return r.filter(r=>{let n=sq(sz(t.condition).evaluate(e,r));return void 0!==n&&eA(n,eI)});if(t instanceof sb)return r.filter(e=>e.isFoundDocument()&&e.key.getCollectionPath().lastSegment()===t.collectionId);if(t instanceof sN)return r.filter(e=>e.isFoundDocument());if(t instanceof sS)return r.filter(e=>e.isFoundDocument()&&t.Pr.has(e.key.path.toStringWithLeadingSlash()));if(t instanceof sC)return r.slice(0,t.limit);if(t instanceof sD)return function(e,t,r){let n=t.orderings.map(e=>({Ms:sz(e.expr),direction:e.direction}));return[...r].sort((t,r)=>{for(let{Ms:s,direction:i}of n){let n=ek(sq(s.evaluate(e,t))??eS,sq(s.evaluate(e,r))??eS);if(0!==n)return"ascending"===i?n:-n}return 0})}(e,t,r);throw Error(`Unknown stage: ${t._name}`)}({serializer:e.serializer,serverTimestampBehavior:e.listenOptions?.serverTimestampBehavior},t,r);return r}function aN(e,t){return ab(e,[t]).length>0}function aS(e){let t=function(e){for(let t=e.stages.length-1;t>=0;t--){let r=e.stages[t];if(r instanceof sD)return r.orderings}throw Error("Pipeline must contain at least one Sort stage")}(e);return(r,n)=>{for(let s of t){let t=ek(sq(sz(s.expr).evaluate({serializer:e.serializer},r))||eS,sq(sz(s.expr).evaluate({serializer:e.serializer},n))||eS);if(0!==t)return"ascending"===s.direction?t:-t}return 0}}function aI(e){for(let t=e.stages.length-1;t>=0;t--){let r=e.stages[t];if(r instanceof sC)return{limit:r.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aC{constructor(){this.changes=new t6(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,tP.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return void 0!==r?nT.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aV{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aA{constructor(e,t,r,n){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=n}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(n=>(r=n,this.remoteDocumentCache.getEntry(e,t))).next(e=>(null!==r&&tu(r.mutation,e,$.empty(),er.now()),e))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.getLocalViewOfDocuments(e,t,rn()).next(()=>t))}getLocalViewOfDocuments(e,t,r=rn()){let n=re();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,r).next(e=>{let t=t8();return e.forEach((e,r)=>{t=t.insert(e,r.overlayedDocument)}),t}))}getOverlayedDocuments(e,t){let r=re();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,rn()))}populateOverlays(e,t,r){let n=[];return r.forEach(e=>{t.has(e)||n.push(e)}),this.documentOverlayCache.getOverlays(e,n).next(e=>{e.forEach((e,r)=>{t.set(e,r)})})}computeViews(e,t,r,n){let s=t9,i=re(),a=re();return t.forEach((e,t)=>{let a=r.get(t.key);n.has(t.key)&&(void 0===a||a.mutation instanceof th)?s=s.insert(t.key,t):void 0!==a?(i.set(t.key,a.mutation.getFieldMask()),tu(a.mutation,t,a.mutation.getFieldMask(),er.now())):i.set(t.key,$.empty())}),this.recalculateAndSaveOverlays(e,s).next(e=>(e.forEach((e,t)=>i.set(e,t)),t.forEach((e,t)=>a.set(e,new aV(t,i.get(e)??null))),a))}recalculateAndSaveOverlays(e,t){let r=re(),n=new A((e,t)=>e-t),s=rn();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(e=>{for(let s of e)s.keys().forEach(e=>{let i=t.get(e);if(null===i)return;let a=r.get(e)||$.empty();a=s.applyToLocalView(i,a),r.set(e,a);let o=(n.get(s.batchId)||rn()).add(e);n=n.insert(s.batchId,o)})}).next(()=>{let i=[],a=n.getReverseIterator();for(;a.hasNext();){let n=a.getNext(),o=n.key,u=n.value,l=re();u.forEach(e=>{if(!s.has(e)){let n=to(t.get(e),r.get(e));null!==n&&l.set(e,n),s=s.add(e)}}),i.push(this.documentOverlayCache.saveOverlays(e,o,l))}return nT.waitFor(i)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.recalculateAndSaveOverlays(e,t))}getDocumentsMatchingQuery(e,t,r,n){return al(t)?this.getDocumentsMatchingPipeline(e,t,r,n):K.isDocumentKey(t.path)&&null===t.collectionGroup&&0===t.filters.length?this.getDocumentsMatchingDocumentQuery(e,t.path):tK(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,n):this.getDocumentsMatchingCollectionQuery(e,t,r,n)}getNextDocuments(e,t,r,n){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,n).next(s=>{let i=n-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,n-s.size):nT.resolve(re()),a=-1,o=s;return i.next(t=>nT.forEach(t,(t,r)=>(a<r.largestBatchId&&(a=r.largestBatchId),s.get(t)?nT.resolve():this.remoteDocumentCache.getEntry(e,t).next(e=>{o=o.insert(t,e)}))).next(()=>this.populateOverlays(e,t,s)).next(()=>this.computeViews(e,o,t,rn())).next(e=>({batchId:a,changes:t7(e)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new K(t)).next(e=>{let t=t8();return e.isFoundDocument()&&(t=t.insert(e.key,e)),t})}getDocumentsMatchingCollectionGroupQuery(e,t,r,n){let s=t.collectionGroup,i=t8();return this.indexManager.getCollectionParents(e,s).next(a=>nT.forEach(a,a=>{let o=new tG(a.child(s),null,t.explicitOrderBy.slice(),t.filters.slice(),t.limit,t.limitType,t.startAt,t.endAt);return this.getDocumentsMatchingCollectionQuery(e,o,r,n).next(e=>{e.forEach((e,t)=>{i=i.insert(e,t)})})}).next(()=>i))}getDocumentsMatchingCollectionQuery(e,t,r,n){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(i=>(s=i,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,n))).next(e=>this.retrieveMatchingLocalDocuments(s,e,e=>t1(t,e)))}getDocumentsMatchingPipeline(e,t,r,n){if("collection_group"===sO(t)){let s=sM(t),i=t8();return this.indexManager.getCollectionParents(e,s).next(a=>nT.forEach(a,a=>{let o=function(e,t){let r=e.stages.map(e=>e instanceof sb?new sx(t.canonicalString(),{}):e);return new sP(e.serializer,r)}(t,a.child(s));return this.getDocumentsMatchingPipeline(e,o,r,n).next(e=>{e.forEach((e,t)=>{i=i.insert(e,t)})})}).next(()=>i))}{let s;return this.getOverlaysForPipeline(e,t,r.largestBatchId).next(i=>{switch(s=i,sO(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,n);case"documents":let a=rn();for(let e of sF(t))a=a.add(K.fromPath(e));return this.remoteDocumentCache.getEntries(e,a);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new O("invalid-argument",`Invalid pipeline source to execute offline: ${au(t)}`)}}).next(e=>this.retrieveMatchingLocalDocuments(s,e,e=>aN(t,e)))}}retrieveMatchingLocalDocuments(e,t,r){e.forEach((e,r)=>{let n=r.getKey();null===t.get(n)&&(t=t.insert(n,tP.newInvalidDocument(n)))});let n=t8();return t.forEach((t,s)=>{let i=e.get(t);void 0!==i&&tu(i.mutation,s,$.empty(),er.now()),r(s)&&(n=n.insert(t,s))}),n}getOverlaysForPipeline(e,t,r){switch(sO(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,F.fromString(sU(t)),r);case"collection_group":throw new O("invalid-argument",`Unexpected collection group pipeline: ${au(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,sF(t).map(e=>K.fromPath(e)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new O("invalid-argument",`Failed to get overlays for pipeline: ${au(t)}`)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aD{constructor(e){this.serializer=e,this.Qs=new Map,this.Ws=new Map}getBundleMetadata(e,t){return nT.resolve(this.Qs.get(t))}saveBundleMetadata(e,t){return this.Qs.set(t.id,{id:t.id,version:t.version,createTime:rV(t.createTime)}),nT.resolve()}getNamedQuery(e,t){return nT.resolve(this.Ws.get(t))}saveNamedQuery(e,t){return this.Ws.set(t.name,{name:t.name,query:function(e){let t=function(e){var t;let r,n=function(e){let t=rk(e);return 4===t.length?F.emptyPath():rU(t)}(e.parent),s=e.structuredQuery,i=s.from?s.from.length:0,a=null;if(i>0){b(1===i,65062);let e=s.from[0];e.allDescendants?a=e.collectionId:n=n.child(e.collectionId)}let o=[];s.where&&(o=function(e){var t;let r=function e(t){return void 0!==t.unaryFilter?function(e){switch(e.unaryFilter.op){case"IS_NAN":let t=rB(e.unaryFilter.field);return tE.create(t,"==",{doubleValue:NaN});case"IS_NULL":let r=rB(e.unaryFilter.field);return tE.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let n=rB(e.unaryFilter.field);return tE.create(n,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let s=rB(e.unaryFilter.field);return tE.create(s,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return T(61313);default:return T(60726)}}(t):void 0!==t.fieldFilter?tE.create(rB(t.fieldFilter.field),function(e){switch(e){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return T(58110);default:return T(50506)}}(t.fieldFilter.op),t.fieldFilter.value):void 0!==t.compositeFilter?tT.create(t.compositeFilter.filters.map(t=>e(t)),function(e){switch(e){case"AND":return"and";case"OR":return"or";default:return T(1026)}}(t.compositeFilter.op)):T(30097,{filter:t})}(e);return r instanceof tT&&tb(t=r)&&tx(t)?r.getFilters():[r]}(s.where));let u=[];s.orderBy&&(u=s.orderBy.map(e=>new tL(rB(e.field),function(e){switch(e){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(e.direction))));let l=null;s.limit&&(l=null==(r="object"==typeof(t=s.limit)?t.value:t)?null:r);let c=null;s.startAt&&(c=function(e){let t=!!e.before;return new ty(e.values||[],t)}(s.startAt));let h=null;return s.endAt&&(h=function(e){let t=!e.before;return new ty(e.values||[],t)}(s.endAt)),new tG(n,a,u,o,l,"F",c,h)}({parent:e.parent,structuredQuery:e.structuredQuery});return"LAST"===e.limitType?tX(t,t.limit,"L"):t}(t.bundledQuery),readTime:rV(t.readTime)}),nT.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ak{constructor(){this.overlays=new A(K.comparator),this.Gs=new Map}getOverlay(e,t){return nT.resolve(this.overlays.get(t))}getOverlays(e,t){let r=re();return nT.forEach(t,t=>this.getOverlay(e,t).next(e=>{null!==e&&r.set(t,e)})).next(()=>r)}getAllOverlays(e,t){let r=re();return this.overlays.forEach((e,n)=>{n.largestBatchId>t&&r.set(e,n)}),nT.resolve(r)}saveOverlays(e,t,r){return r.forEach((r,n)=>{this.Zr(e,t,n)}),nT.resolve()}removeOverlaysForBatchId(e,t,r){let n=this.Gs.get(r);return void 0!==n&&(n.forEach(e=>this.overlays=this.overlays.remove(e)),this.Gs.delete(r)),nT.resolve()}getOverlaysForCollection(e,t,r){let n=re(),s=t.length+1,i=new K(t.child("")),a=this.overlays.getIteratorFrom(i);for(;a.hasNext();){let e=a.getNext().value,i=e.getKey();if(!t.isPrefixOf(i.path))break;i.path.length===s&&e.largestBatchId>r&&n.set(e.getKey(),e)}return nT.resolve(n)}getOverlaysForCollectionGroup(e,t,r,n){let s=new A((e,t)=>e-t),i=this.overlays.getIterator();for(;i.hasNext();){let e=i.getNext().value;if(e.getKey().getCollectionGroup()===t&&e.largestBatchId>r){let t=s.get(e.largestBatchId);null===t&&(t=re(),s=s.insert(e.largestBatchId,t)),t.set(e.getKey(),e)}}let a=re(),o=s.getIterator();for(;o.hasNext()&&(o.getNext().value.forEach((e,t)=>a.set(e,t)),!(a.size()>=n)););return nT.resolve(a)}Zr(e,t,r){let n=this.overlays.get(r.key);if(null!==n){let e=this.Gs.get(n.largestBatchId).delete(r.key);this.Gs.set(n.largestBatchId,e)}this.overlays=this.overlays.insert(r.key,new ay(t,r));let s=this.Gs.get(t);void 0===s&&(s=rn(),this.Gs.set(t,s)),this.Gs.set(t,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aL{constructor(){this.sessionToken=es.EMPTY_BYTE_STRING}getSessionToken(e){return nT.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,nT.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aR{constructor(){this.zs=new L(aP.js),this.Hs=new L(aP.Js)}isEmpty(){return this.zs.isEmpty()}addReference(e,t){let r=new aP(e,t);this.zs=this.zs.add(r),this.Hs=this.Hs.add(r)}Ys(e,t){e.forEach(e=>this.addReference(e,t))}removeReference(e,t){this.Zs(new aP(e,t))}Xs(e,t){e.forEach(e=>this.removeReference(e,t))}e_(e){let t=new K(new F([])),r=new aP(t,e),n=new aP(t,e+1),s=[];return this.Hs.forEachInRange([r,n],e=>{this.Zs(e),s.push(e.key)}),s}t_(){this.zs.forEach(e=>this.Zs(e))}Zs(e){this.zs=this.zs.delete(e),this.Hs=this.Hs.delete(e)}n_(e){let t=new K(new F([])),r=new aP(t,e),n=new aP(t,e+1),s=rn();return this.Hs.forEachInRange([r,n],e=>{s=s.add(e.key)}),s}containsKey(e){let t=new aP(e,0),r=this.zs.firstAfterOrEqual(t);return null!==r&&e.isEqual(r.key)}}class aP{constructor(e,t){this.key=e,this.r_=t}static js(e,t){return K.comparator(e.key,t.key)||S(e.r_,t.r_)}static Js(e,t){return S(e.r_,t.r_)||K.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aO{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Gr=1,this.i_=new L(aP.js)}checkEmpty(e){return nT.resolve(0===this.mutationQueue.length)}addMutationBatch(e,t,r,n){let s=this.Gr;this.Gr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let i=new ap(s,t,r,n);for(let t of(this.mutationQueue.push(i),n))this.i_=this.i_.add(new aP(t.key,s)),this.indexManager.addToCollectionParentIndex(e,t.key.path.popLast());return nT.resolve(i)}lookupMutationBatch(e,t){return nT.resolve(this.s_(t))}getNextMutationBatchAfterBatchId(e,t){let r=this.__(t+1),n=r<0?0:r;return nT.resolve(this.mutationQueue.length>n?this.mutationQueue[n]:null)}getHighestUnacknowledgedBatchId(){return nT.resolve(0===this.mutationQueue.length?-1:this.Gr-1)}getAllMutationBatches(e){return nT.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new aP(t,0),n=new aP(t,Number.POSITIVE_INFINITY),s=[];return this.i_.forEachInRange([r,n],e=>{let t=this.s_(e.r_);s.push(t)}),nT.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new L(S);return t.forEach(e=>{let t=new aP(e,0),n=new aP(e,Number.POSITIVE_INFINITY);this.i_.forEachInRange([t,n],e=>{r=r.add(e.r_)})}),nT.resolve(this.o_(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,n=r.length+1,s=r;K.isDocumentKey(s)||(s=s.child(""));let i=new aP(new K(s),0),a=new L(S);return this.i_.forEachWhile(e=>{let t=e.key.path;return!!r.isPrefixOf(t)&&(t.length===n&&(a=a.add(e.r_)),!0)},i),nT.resolve(this.o_(a))}o_(e){let t=[];return e.forEach(e=>{let r=this.s_(e);null!==r&&t.push(r)}),t}removeMutationBatch(e,t){b(0===this.a_(t.batchId,"removed"),55003),this.mutationQueue.shift();let r=this.i_;return nT.forEach(t.mutations,n=>{let s=new aP(n.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,n.key)}).next(()=>{this.i_=r})}Hr(e){}containsKey(e,t){let r=new aP(t,0),n=this.i_.firstAfterOrEqual(r);return nT.resolve(t.isEqual(n&&n.key))}performConsistencyCheck(e){return this.mutationQueue.length,nT.resolve()}a_(e,t){return this.__(e)}__(e){return 0===this.mutationQueue.length?0:e-this.mutationQueue[0].batchId}s_(e){let t=this.__(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aU{constructor(e){this.u_=e,this.docs=new A(K.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,n=this.docs.get(r),s=n?n.size:0,i=this.u_(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:i}),this.size+=i-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return nT.resolve(r?r.document.mutableCopy():tP.newInvalidDocument(t))}getEntries(e,t){let r=t9;return t.forEach(e=>{let t=this.docs.get(e);r=r.insert(e,t?t.document.mutableCopy():tP.newInvalidDocument(e))}),nT.resolve(r)}getAllEntries(e){let t=t9;return this.docs.forEach((e,r)=>{t=t.insert(e,r.document)}),nT.resolve(t)}getDocumentsMatchingQuery(e,t,r,n){let s,i;al(t)?(s=F.fromString(sU(t)),i=e=>aN(t,e)):(s=t.path,i=e=>t1(t,e));let a=t9,o=new K(s.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(o);for(;u.hasNext();){let{key:e,value:{document:t}}=u.getNext();if(!s.isPrefixOf(e.path))break;e.path.length>s.length+1||0>=function(e,t){let r=e.readTime.compareTo(t.readTime);return 0!==r?r:0!==(r=K.comparator(e.documentKey,t.documentKey))?r:S(e.largestBatchId,t.largestBatchId)}(new tU(t.readTime,t.key,-1),r)||(n.has(t.key)||i(t))&&(a=a.insert(t.key,t.mutableCopy()))}return nT.resolve(a)}getAllFromCollectionGroup(e,t,r,n){T(9500)}c_(e,t){return nT.forEach(this.docs,e=>t(e))}newChangeBuffer(e){return new aM(this)}getSize(e){return nT.resolve(this.size)}}class aM extends aC{constructor(e){super(),this.$s=e}applyChanges(e){let t=[];return this.changes.forEach((r,n)=>{n.isValidDocument()?t.push(this.$s.addEntry(e,n)):this.$s.removeEntry(r)}),nT.waitFor(t)}getFromCache(e,t){return this.$s.getEntry(e,t)}getAllFromCache(e,t){return this.$s.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aF{constructor(e){this.persistence=e,this.l_=new t6(e=>am(e),af),this.lastRemoteSnapshotVersion=tR.min(),this.highestTargetId=0,this.E_=0,this.h_=new aR,this.targetCount=0,this.T_=ax.ws()}forEachTarget(e,t){return this.l_.forEach((e,r)=>t(r)),nT.resolve()}getLastRemoteSnapshotVersion(e){return nT.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return nT.resolve(this.E_)}allocateTargetId(e){return this.highestTargetId=this.T_.next(),nT.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.E_&&(this.E_=t),nT.resolve()}Ds(e){this.l_.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.T_=new ax(t),this.highestTargetId=t),e.sequenceNumber>this.E_&&(this.E_=e.sequenceNumber)}addTargetData(e,t){return this.Ds(t),this.targetCount+=1,nT.resolve()}updateTargetData(e,t){return this.Ds(t),nT.resolve()}removeTargetData(e,t){return this.l_.delete(t.target),this.h_.e_(t.targetId),this.targetCount-=1,nT.resolve()}removeTargets(e,t,r){let n=0,s=[];return this.l_.forEach((i,a)=>{a.sequenceNumber<=t&&null===r.get(a.targetId)&&(this.l_.delete(i),s.push(this.removeMatchingKeysForTargetId(e,a.targetId)),n++)}),nT.waitFor(s).next(()=>n)}getTargetCount(e){return nT.resolve(this.targetCount)}getTargetData(e,t){let r=this.l_.get(t)||null;return nT.resolve(r)}addMatchingKeys(e,t,r){return this.h_.Ys(t,r),nT.resolve()}removeMatchingKeys(e,t,r){this.h_.Xs(t,r);let n=this.persistence.referenceDelegate,s=[];return n&&t.forEach(t=>{s.push(n.markPotentiallyOrphaned(e,t))}),nT.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.h_.e_(t),nT.resolve()}getMatchingKeysForTargetId(e,t){let r=this.h_.n_(t);return nT.resolve(r)}containsKey(e,t){return nT.resolve(this.h_.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aB{constructor(e,t){this.P_={},this.overlays={},this.I_=new nv(0),this.R_=!1,this.R_=!0,this.A_=new aL,this.referenceDelegate=e(this),this.V_=new aF(this),this.indexManager=new aE,this.remoteDocumentCache=new aU(e=>this.referenceDelegate.d_(e)),this.serializer=new av(t),this.f_=new aD(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.R_=!1,Promise.resolve()}get started(){return this.R_}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ak,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.P_[e.toKey()];return r||(r=new aO(t,this.referenceDelegate),this.P_[e.toKey()]=r),r}getGlobalsCache(){return this.A_}getTargetCache(){return this.V_}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.f_}runTransaction(e,t,r){w("MemoryPersistence","Starting transaction:",e);let n=new aq(this.I_.next());return this.referenceDelegate.m_(),r(n).next(e=>this.referenceDelegate.p_(n).next(()=>e)).toPromise().then(e=>(n.raiseOnCommittedEvent(),e))}g_(e,t){return nT.or(Object.values(this.P_).map(r=>()=>r.containsKey(e,t)))}}class aq extends n_{constructor(e){super(),this.currentSequenceNumber=e}}class a${constructor(e){this.persistence=e,this.y_=new aR,this.w_=null}static b_(e){return new a$(e)}get S_(){if(this.w_)return this.w_;throw T(60996)}addReference(e,t,r){return this.y_.addReference(r,t),this.S_.delete(r.toString()),nT.resolve()}removeReference(e,t,r){return this.y_.removeReference(r,t),this.S_.add(r.toString()),nT.resolve()}markPotentiallyOrphaned(e,t){return this.S_.add(t.toString()),nT.resolve()}removeTarget(e,t){this.y_.e_(t.targetId).forEach(e=>this.S_.add(e.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(e=>{e.forEach(e=>this.S_.add(e.toString()))}).next(()=>r.removeTargetData(e,t))}m_(){this.w_=new Set}p_(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return nT.forEach(this.S_,r=>{let n=K.fromPath(r);return this.v_(e,n).next(e=>{e||t.removeEntry(n,tR.min())})}).next(()=>(this.w_=null,t.apply(e)))}updateLimboDocument(e,t){return this.v_(e,t).next(e=>{e?this.S_.delete(t.toString()):this.S_.add(t.toString())})}d_(e){return 0}v_(e,t){return nT.or([()=>nT.resolve(this.y_.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.g_(e,t)])}}class az{constructor(e,t){this.persistence=e,this.D_=new t6(e=>(function(e){let t="";for(let r=0;r<e.length;r++)t.length>0&&(t+="\x01\x01"),t=function(e,t){let r=t,n=e.length;for(let t=0;t<n;t++){let n=e.charAt(t);switch(n){case"\0":r+="\x01\x10";break;case"\x01":r+="\x01\x11";break;default:r+=n}}return r}(e.get(r),t);return t+"\x01\x01"})(e.path),(e,t)=>e.isEqual(t)),this.garbageCollector=new nC(this,t)}static b_(e,t){return new az(e,t)}m_(){}p_(e){return nT.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}ir(e){let t=this.Cs(e);return this.persistence.getTargetCache().getTargetCount(e).next(e=>t.next(t=>e+t))}Cs(e){let t=0;return this.sr(e,e=>{t++}).next(()=>t)}sr(e,t){return nT.forEach(this.D_,(r,n)=>this.Os(e,r,n).next(e=>e?nT.resolve():t(n)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,n=this.persistence.getRemoteDocumentCache(),s=n.newChangeBuffer();return n.c_(e,n=>this.Os(e,n,t).next(e=>{e||(r++,s.removeEntry(n,tR.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.D_.set(t,e.currentSequenceNumber),nT.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.D_.set(r,e.currentSequenceNumber),nT.resolve()}removeReference(e,t,r){return this.D_.set(r,e.currentSequenceNumber),nT.resolve()}updateLimboDocument(e,t){return this.D_.set(t,e.currentSequenceNumber),nT.resolve()}d_(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=function e(t){switch(eV(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let r=ef(t);return r?16+e(r):16;case 5:return 2*t.stringValue.length;case 6:return eu(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return(t.arrayValue.values||[]).reduce((t,r)=>t+e(r),0);case 10:case 11:var n;let s;return n=t.mapValue,s=0,G(n.fields,(t,r)=>{s+=t.length+e(r)}),s;default:throw T(13486,{value:t})}}(e.data.value)),t}Os(e,t,r){return nT.or([()=>this.persistence.g_(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let e=this.D_.get(t);return nT.resolve(void 0!==e&&e>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aG{constructor(e,t,r,n){this.targetId=e,this.fromCache=t,this.Vo=r,this.fo=n}static mo(e,t){let r=rn(),n=rn();for(let e of t.docChanges)switch(e.type){case 0:r=r.add(e.doc.key);break;case 1:n=n.add(e.doc.key)}return new aG(e,t.fromCache,r,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aj(e,t){return K.comparator(e.key,t.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aK{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aQ{constructor(){this.po=!1,this.yo=!1,this.wo=100,this.bo=(0,u.G6)()?8:function(e){let t=e.match(/Android ([\d.]+)/i);return Number(t?t[1].split(".").slice(0,2).join("."):"-1")}((0,u.z$)())>0?6:4}initialize(e,t){this.So=e,this.indexManager=t,this.po=!0}getDocumentsMatchingQuery(e,t,r,n){let s={result:null};return this.vo(e,t).next(e=>{s.result=e}).next(()=>{if(!s.result)return this.Do(e,t,n,r).next(e=>{s.result=e})}).next(()=>{if(s.result)return;let r=new aK;return this.xo(e,t,r).next(n=>{if(s.result=n,this.yo)return this.Co(e,t,r,n.size)})}).next(()=>s.result)}Co(e,t,r,n){return al(t)?nT.resolve():r.documentReadCount<this.wo?(y()<=c.in.DEBUG&&w("QueryEngine","SDK will not create cache indexes for query:",t0(t),"since it only creates cache indexes for collection contains","more than or equal to",this.wo,"documents"),nT.resolve()):(y()<=c.in.DEBUG&&w("QueryEngine","Query:",t0(t),"scans",r.documentReadCount,"local documents and returns",n,"documents as results."),r.documentReadCount>this.bo*n?(y()<=c.in.DEBUG&&w("QueryEngine","The SDK decides to create cache indexes for query:",t0(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,tW(t))):nT.resolve())}vo(e,t){if(al(t))return nT.resolve(null);let r=t;if(tj(r))return nT.resolve(null);let n=tW(r);return this.indexManager.getIndexType(e,n).next(t=>0===t?null:(null!==r.limit&&1===t&&(n=tW(r=tX(r,null,"F"))),this.indexManager.getDocumentsMatchingTarget(e,n).next(t=>{let s=rn(...t);return this.So.getDocuments(e,s).next(t=>this.indexManager.getMinOffset(e,n).next(n=>{let i=this.Fo(r,t);return this.Oo(r,i,s,n.readTime)?this.vo(e,tX(r,null,"F")):this.Mo(e,i,r,n)}))})))}Do(e,t,r,n){return(al(t)?function(e){for(let t of e.stages){if(t instanceof sC||t instanceof sV)return!1;if(t instanceof sI){if(t.condition instanceof sp&&"exists"===t.condition._expr.name&&t.condition._expr.params[0]instanceof su&&t.condition._expr.params[0].fieldName===U)continue;return!1}}return!0}(t):tj(t))||n.isEqual(tR.min())?nT.resolve(null):this.So.getDocuments(e,r).next(s=>{let i=this.Fo(t,s);return this.Oo(t,i,r,n)?nT.resolve(null):(y()<=c.in.DEBUG&&w("QueryEngine","Re-using previous result from %s to execute query: %s",n.toString(),ac(t)),this.Mo(e,i,t,function(e,t){let r=e.toTimestamp().seconds,n=e.toTimestamp().nanoseconds+1;return new tU(tR.fromTimestamp(1e9===n?new er(r+1,0):new er(r,n)),K.empty(),-1)}(n,0)).next(e=>e))})}Fo(e,t){let r,n;return al(e)?(r=new L(aj),n=t=>aN(e,t)):(r=new L(t2(e)),n=t=>t1(e,t)),t.forEach((e,t)=>{n(t)&&(r=r.add(t))}),r}Oo(e,t,r,n){if(al(e))return e.stages.some(e=>e instanceof sC||e instanceof sV);if(null===e.limit)return!1;if(r.size!==t.size)return!0;let s="F"===e.limitType?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(n)>0)}xo(e,t,r){return y()<=c.in.DEBUG&&w("QueryEngine","Using full collection scan to execute query:",ac(t)),this.So.getDocumentsMatchingQuery(e,t,tU.min(),r)}Mo(e,t,r,n){return this.So.getDocumentsMatchingQuery(e,r,n).next(e=>(t.forEach(t=>{e=e.insert(t.key,t)}),e))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let aW="LocalStore";class aH{constructor(e,t,r,n){this.persistence=e,this.No=t,this.serializer=n,this.Lo=new A(S),this.Bo=new t6(e=>am(e),af),this.Uo=new Map,this.ko=e.getRemoteDocumentCache(),this.V_=e.getTargetCache(),this.f_=e.getBundleCache(),this.qo(r)}qo(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new aA(this.ko,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ko.setIndexManager(this.indexManager),this.No.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Lo))}}async function aY(e,t){return await e.persistence.runTransaction("Handle user change","readonly",r=>{let n;return e.mutationQueue.getAllMutationBatches(r).next(s=>(n=s,e.qo(t),e.mutationQueue.getAllMutationBatches(r))).next(t=>{let s=[],i=[],a=rn();for(let e of n)for(let t of(s.push(e.batchId),e.mutations))a=a.add(t.key);for(let e of t)for(let t of(i.push(e.batchId),e.mutations))a=a.add(t.key);return e.localDocuments.getDocuments(r,a).next(e=>({$o:e,removedBatchIds:s,addedBatchIds:i}))})})}function aX(e){return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.V_.getLastRemoteSnapshotVersion(t))}async function aJ(e,t,r){let n=e.Lo.get(t);try{r||await e.persistence.runTransaction("Release target",r?"readwrite":"readwrite-primary",t=>e.persistence.referenceDelegate.removeTarget(t,n))}catch(e){if(!nx(e))throw e;w(aW,`Failed to update sequence numbers for target ${t}: ${e}`)}e.Lo=e.Lo.remove(t),e.Bo.delete(n.target)}function aZ(e,t,r){let n=tR.min(),s=rn();return e.persistence.runTransaction("Execute query","readwrite",i=>(function(e,t,r){let n=e.Bo.get(r);return void 0!==n?nT.resolve(e.Lo.get(n)):e.V_.getTargetData(t,r)})(e,i,al(t)?t:tW(t)).next(t=>{if(t)return n=t.lastLimboFreeSnapshotVersion,e.V_.getMatchingKeysForTargetId(i,t.targetId).next(e=>{s=e})}).next(()=>e.No.getDocumentsMatchingQuery(i,t,r?n:tR.min(),r?s:rn())).next(t=>((function(e,t){t.forEach((t,r)=>{let n=r.key.getCollectionGroup(),s=e.Uo.get(n)||tR.min();r.readTime.compareTo(s)>0&&e.Uo.set(n,r.readTime)})})(e,t),{documents:t,Wo:s})))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Yo=0,this.Zo=null,this.Xo=!0}ea(){0===this.Yo&&(this.ta("Unknown"),this.Zo=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Zo=null,this.na("Backend didn't respond within 10 seconds."),this.ta("Offline"),Promise.resolve())))}ra(e){"Online"===this.state?this.ta("Unknown"):(this.Yo++,this.Yo>=1&&(this.ia(),this.na(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ta("Offline")))}set(e){this.ia(),this.Yo=0,"Online"===e&&(this.Xo=!1),this.ta(e)}ta(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}na(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Xo?(v(t),this.Xo=!1):w("OnlineStateTracker",t)}ia(){null!==this.Zo&&(this.Zo.cancel(),this.Zo=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let a1="RemoteStore";class a2{constructor(e,t,r,n,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.sa=[],this._a=new Map,this.oa=new Map,this.aa=new Map,this.ua=new ax(1e3),this.ca=new ax(1001),this.la=new Set,this.Ea=[],this.ha=s,this.ha.Qe(e=>{r.enqueueAndForget(async()=>{or(this)&&(w(a1,"Restarting streams for network reachability change."),await async function(e){e.la.add(4),await a4(e),e.Ta.set("Unknown"),e.la.delete(4),await a3(e)}(this))})}),this.Ta=new a0(r,n)}}async function a3(e){if(or(e))for(let t of e.Ea)await t(!0)}async function a4(e){for(let t of e.Ea)await t(!1)}function a6(e,t){return e.oa.get(t)||void 0}function a9(e,t){let r=a6(e,t.targetId);if(void 0!==r&&e._a.has(r))return;let n=function(e,t){let r=a6(e,t);void 0!==r&&e.aa.delete(r);let n=t%2!=0?e.ca.next():e.ua.next();return e.oa.set(t,n),e.aa.set(n,t),n}(e,t.targetId);w(a1,"remoteStoreListen mapping SDK target ID to remote",t.targetId,n);let s=new aw(t.target,n,t.purpose,t.sequenceNumber,t.snapshotVersion,t.lastLimboFreeSnapshotVersion,t.resumeToken);e._a.set(n,s),ot(e)?oe(e):ow(e).Yt()&&a8(e,s)}function a5(e,t){let r=ow(e),n=a6(e,t);w(a1,"remoteStoreUnlisten removing mapping of SDK target ID to remote",t,n),e._a.delete(n),e.oa.delete(t),e.aa.delete(n),r.Yt()&&a7(e,n),0===e._a.size&&(r.Yt()?r.en():or(e)&&e.Ta.set("Unknown"))}function a8(e,t){if(e.Pa.J(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(tR.min())>0){let r=e.aa.get(t.targetId);if(void 0===r)return void w(a1,"SDK target ID not found for remote ID: "+t.targetId);let n=e.remoteSyncer.getRemoteKeysForTarget(r).size;t=t.withExpectedCount(n)}ow(e).Pn(t)}function a7(e,t){e.Pa.J(t),ow(e).In(t)}function oe(e){e.Pa=new ry({getRemoteKeysForTarget:t=>{let r=e.aa.get(t);return void 0!==r?e.remoteSyncer.getRemoteKeysForTarget(r):rn()},ye:t=>e._a.get(t)||null,Ve:()=>e.datastore.serializer.databaseId}),ow(e).start(),e.Ta.ea()}function ot(e){return or(e)&&!ow(e).Jt()&&e._a.size>0}function or(e){return 0===e.la.size}async function on(e){e.Ta.set("Online")}async function os(e){e._a.forEach((t,r)=>{a8(e,t)})}async function oi(e,t){e.Pa=void 0,ot(e)?(e.Ta.ra(t),oe(e)):e.Ta.set("Unknown")}async function oa(e,t,r){if(e.Ta.set("Online"),t instanceof rf&&2===t.state&&t.cause)try{await async function(e,t){let r=t.cause;for(let n of t.targetIds){if(e._a.has(n)){let t=e.aa.get(n);void 0!==t&&(await e.remoteSyncer.rejectListen(t,r),e.oa.delete(t),e.aa.delete(n)),e._a.delete(n)}e.Pa.removeTarget(n)}}(e,t)}catch(r){w(a1,"Failed to remove targets %s: %s ",t.targetIds.join(","),r),await oo(e,r)}else if(t instanceof rd?e.Pa._e(t):t instanceof rm?e.Pa.he(t):e.Pa.ue(t),!r.isEqual(tR.min()))try{let t=await aX(e.localStore);r.compareTo(t)>=0&&await function(e,t){let r=e.Pa.fe(t);r.targetChanges.forEach((r,n)=>{if(r.resumeToken.approximateByteSize()>0){let s=e._a.get(n);s&&e._a.set(n,s.withResumeToken(r.resumeToken,t))}}),r.targetMismatches.forEach((t,r)=>{let n=e._a.get(t);if(!n)return;e._a.set(t,n.withResumeToken(es.EMPTY_BYTE_STRING,n.snapshotVersion)),a7(e,t);let s=new aw(n.target,t,r,n.sequenceNumber);a8(e,s)});let n=function(e,t){let r=new Map;t.targetChanges.forEach((t,n)=>{let s=e.aa.get(n);void 0!==s&&r.set(s,t)});let n=new A(S);return t.targetMismatches.forEach((t,r)=>{let s=e.aa.get(t);void 0!==s&&(n=n.insert(s,r))}),new rc(t.snapshotVersion,r,n,t.documentUpdates,t.augmentedDocumentUpdates,t.resolvedLimboDocuments)}(e,r);return e.remoteSyncer.applyRemoteEvent(n)}(e,r)}catch(t){w(a1,"Failed to raise snapshot:",t),await oo(e,t)}}async function oo(e,t,r){if(!nx(t))throw t;e.la.add(1),await a4(e),e.Ta.set("Offline"),r||(r=()=>aX(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{w(a1,"Retrying IndexedDB access"),await r(),e.la.delete(1),await a3(e)})}function ou(e,t){return t().catch(r=>oo(e,r,t))}async function ol(e){let t=ov(e),r=e.sa.length>0?e.sa[e.sa.length-1].batchId:-1;for(;or(e)&&e.sa.length<10;)try{let n=await function(e,t){return e.persistence.runTransaction("Get next mutation batch","readonly",r=>(void 0===t&&(t=-1),e.mutationQueue.getNextMutationBatchAfterBatchId(r,t)))}(e.localStore,r);if(null===n){0===e.sa.length&&t.en();break}r=n.batchId,function(e,t){e.sa.push(t);let r=ov(e);r.Yt()&&r.Rn&&r.An(t.mutations)}(e,n)}catch(t){await oo(e,t)}oc(e)&&oh(e)}function oc(e){return or(e)&&!ov(e).Jt()&&e.sa.length>0}function oh(e){ov(e).start()}async function od(e){ov(e).fn()}async function om(e){let t=ov(e);for(let r of e.sa)t.An(r.mutations)}async function of(e,t,r){let n=e.sa.shift(),s=ag.from(n,t,r);await ou(e,()=>e.remoteSyncer.applySuccessfulWrite(s)),await ol(e)}async function op(e,t){t&&ov(e).Rn&&await async function(e,t){var r;if(function(e){switch(e){case P.OK:return T(64938);case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0;default:return T(15467,{code:e})}}(r=t.code)&&r!==P.ABORTED){let r=e.sa.shift();ov(e).Xt(),await ou(e,()=>e.remoteSyncer.rejectFailedWrite(r.batchId,t)),await ol(e)}}(e,t),oc(e)&&oh(e)}async function og(e,t){e.asyncQueue.verifyOperationInProgress(),w(a1,"RemoteStore received new credentials");let r=or(e);e.la.add(3),await a4(e),r&&e.Ta.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.la.delete(3),await a3(e)}async function oy(e,t){t?(e.la.delete(2),await a3(e)):t||(e.la.add(2),await a4(e),e.Ta.set("Unknown"))}function ow(e){var t,r,n;return e.Ia||(e.Ia=(t=e.datastore,r=e.asyncQueue,n={ct:on.bind(null,e),Et:os.bind(null,e),Tt:oi.bind(null,e),Tn:oa.bind(null,e)},t.pn(),new nd(r,t.connection,t.authCredentials,t.appCheckCredentials,t.serializer,n)),e.Ea.push(async t=>{t?(e.Ia.Xt(),ot(e)?oe(e):e.Ta.set("Unknown")):(await e.Ia.stop(),e.Pa=void 0)})),e.Ia}function ov(e){var t,r,n;return e.Ra||(e.Ra=(t=e.datastore,r=e.asyncQueue,n={ct:()=>Promise.resolve(),Et:od.bind(null,e),Tt:op.bind(null,e),Vn:om.bind(null,e),dn:of.bind(null,e)},t.pn(),new nm(r,t.connection,t.authCredentials,t.appCheckCredentials,t.serializer,n)),e.Ea.push(async t=>{t?(e.Ra.Xt(),await ol(e)):(await e.Ra.stop(),e.sa.length>0&&(w(a1,`Stopping write stream with ${e.sa.length} pending writes`),e.sa=[]))})),e.Ra}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o_{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Aa(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Aa(this.observer.error,e):v("Uncaught Error in snapshot listener:",e.toString()))}Va(){this.muted=!0}Aa(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oE{constructor(e,t,r,n,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=n,this.removalCallback=s,this.deferred=new rX,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(e=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,n,s){let i=new oE(e,t,Date.now()+r,n,s);return i.start(r),i}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){null!==this.timerHandle&&(this.clearTimeout(),this.deferred.reject(new O(P.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>null!==this.timerHandle?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){null!==this.timerHandle&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function oT(e,t){if(v("AsyncQueue",`${t}: ${e}`),nx(e))return new O(P.UNAVAILABLE,`${t}: ${e}`);throw e}class ox{constructor(){this.activeTargetIds=rs}Ba(e){this.activeTargetIds=this.activeTargetIds.add(e)}Ua(e){this.activeTargetIds=this.activeTargetIds.delete(e)}La(){return JSON.stringify({activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()})}}class ob{constructor(){this.fu=new ox,this.mu={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.fu.Ba(e),this.mu[e]||"not-current"}updateQueryState(e,t,r){this.mu[e]=t}removeLocalQueryTarget(e){this.fu.Ua(e)}isLocalQueryTarget(e){return this.fu.activeTargetIds.has(e)}clearQueryState(e){delete this.mu[e]}getAllActiveQueryTargets(){return this.fu.activeTargetIds}isActiveQueryTarget(e){return this.fu.activeTargetIds.has(e)}start(){return this.fu=new ox,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function oN(){return"undefined"!=typeof document?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oS{static emptySet(e){return new oS(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||K.comparator(t.key,r.key):(e,t)=>K.comparator(e.key,t.key),this.keyedMap=t8(),this.sortedSet=new A(this.comparator)}has(e){return null!=this.keyedMap.get(e)}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof oS)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let e=t.getNext().key,n=r.getNext().key;if(!e.isEqual(n))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),0===e.length?"DocumentSet ()":"DocumentSet (\n  "+e.join("  \n")+"\n)"}copy(e,t){let r=new oS;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oI{constructor(){this.pu=new A(K.comparator)}track(e){let t=e.doc.key,r=this.pu.get(t);r?0!==e.type&&3===r.type?this.pu=this.pu.insert(t,e):3===e.type&&1!==r.type?this.pu=this.pu.insert(t,{type:r.type,doc:e.doc}):2===e.type&&2===r.type?this.pu=this.pu.insert(t,{type:2,doc:e.doc}):2===e.type&&0===r.type?this.pu=this.pu.insert(t,{type:0,doc:e.doc}):1===e.type&&0===r.type?this.pu=this.pu.remove(t):1===e.type&&2===r.type?this.pu=this.pu.insert(t,{type:1,doc:r.doc}):0===e.type&&1===r.type?this.pu=this.pu.insert(t,{type:2,doc:e.doc}):T(63341,{we:e,gu:r}):this.pu=this.pu.insert(t,e)}yu(){let e=[];return this.pu.inorderTraversal((t,r)=>{e.push(r)}),e}}class oC{constructor(e,t,r,n,s,i,a,o,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=n,this.mutatedKeys=s,this.fromCache=i,this.syncStateChanged=a,this.excludesMetadataChanges=o,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,n,s){let i=[];return t.forEach(e=>{i.push({type:0,doc:e})}),new oC(e,t,oS.emptySet(t),i,r,n,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ad(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let e=0;e<t.length;e++)if(t[e].type!==r[e].type||!t[e].doc.isEqual(r[e].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oV{constructor(){this.wu=void 0,this.bu=[]}Su(){return this.bu.some(e=>e.vu())}}class oA{constructor(){this.queries=oD(),this.onlineState="Unknown",this.Du=new Set}terminate(){!function(e,t){let r=e.queries;e.queries=oD(),r.forEach((e,r)=>{for(let e of r.bu)e.onError(t)})}(this,new O(P.ABORTED,"Firestore shutting down"))}}function oD(){return new t6(e=>ah(e),ad)}async function ok(e,t){let r=3,n=t.query,s=e.queries.get(n);s?!s.Su()&&t.vu()&&(r=2):(s=new oV,r=t.vu()?0:1);try{switch(r){case 0:s.wu=await e.onListen(n,!0);break;case 1:s.wu=await e.onListen(n,!1);break;case 2:await e.onFirstRemoteStoreListen(n)}}catch(r){let e=oT(r,`Initialization of query '${al(t.query)?au(t.query):t0(t.query)}' failed`);return void t.onError(e)}e.queries.set(n,s),s.bu.push(t),t.xu(e.onlineState),s.wu&&t.Cu(s.wu)&&oO(e)}async function oL(e,t){let r=t.query,n=3,s=e.queries.get(r);if(s){let e=s.bu.indexOf(t);e>=0&&(s.bu.splice(e,1),0===s.bu.length?n=t.vu()?0:1:!s.Su()&&t.vu()&&(n=2))}switch(n){case 0:return e.queries.delete(r),e.onUnlisten(r,!0);case 1:return e.queries.delete(r),e.onUnlisten(r,!1);case 2:return e.onLastRemoteStoreUnlisten(r);default:return}}function oR(e,t){let r=!1;for(let n of t){let t=n.query,s=e.queries.get(t);if(s){for(let e of s.bu)e.Cu(n)&&(r=!0);s.wu=n}}r&&oO(e)}function oP(e,t,r){let n=e.queries.get(t);if(n)for(let e of n.bu)e.onError(r);e.queries.delete(t)}function oO(e){e.Du.forEach(e=>{e.next()})}(n=a||(a={})).Default="default",n.Cache="cache";class oU{constructor(e,t,r){this.query=e,this.Fu=t,this.Ou=!1,this.Mu=null,this.onlineState="Unknown",this.options=r||{}}Cu(e){if(!this.options.includeMetadataChanges){let t=[];for(let r of e.docChanges)3!==r.type&&t.push(r);e=new oC(e.query,e.docs,e.oldDocs,t,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Ou?this.Nu(e)&&(this.Fu.next(e),t=!0):this.Lu(e,this.onlineState)&&(this.Bu(e),t=!0),this.Mu=e,t}onError(e){this.Fu.error(e)}xu(e){this.onlineState=e;let t=!1;return this.Mu&&!this.Ou&&this.Lu(this.Mu,e)&&(this.Bu(this.Mu),t=!0),t}Lu(e,t){return!(e.fromCache&&this.vu())||(!this.options.waitForSyncWhenOnline||!("Offline"!==t))&&(!e.docs.isEmpty()||e.hasCachedResults||"Offline"===t)}Nu(e){if(e.docChanges.length>0)return!0;let t=this.Mu&&this.Mu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&!0===this.options.includeMetadataChanges}Bu(e){e=oC.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Ou=!0,this.Fu.next(e)}vu(){return this.options.source!==a.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oM{constructor(e){this.key=e}}class oF{constructor(e){this.key=e}}class oB{constructor(e,t){this.query=e,this.zu=t,this.ju=null,this.hasCachedResults=!1,this.current=!1,this.Hu=rn(),this.mutatedKeys=rn(),this.Ju=al(e)?aS(e):t2(e),this.Yu=new oS(this.Ju)}get Zu(){return this.zu}Xu(e,t){let r=t?t.ec:new oI,n=t?t.Yu:this.Yu,s=t?t.mutatedKeys:this.mutatedKeys,i=n,a=!1,[o,u]=this.tc(this.query,n);e.inorderTraversal((e,t)=>{var l;let c=n.get(e),h=(al(l=this.query)?aN(l,t):t1(l,t))?t:null,d=!!c&&this.mutatedKeys.has(c.key),m=!!h&&(h.hasLocalMutations||this.mutatedKeys.has(h.key)&&h.hasCommittedMutations),f=!1;c&&h?c.data.isEqual(h.data)?d!==m&&(r.track({type:3,doc:h}),f=!0):this.nc(c,h)||(r.track({type:2,doc:h}),f=!0,(o&&this.Ju(h,o)>0||u&&0>this.Ju(h,u))&&(a=!0)):!c&&h?(r.track({type:0,doc:h}),f=!0):c&&!h&&(r.track({type:1,doc:c}),f=!0,(o||u)&&(a=!0)),f&&(h?(i=i.add(h),s=m?s.add(e):s.delete(e)):(i=i.delete(e),s=s.delete(e)))});let l=this.rc(this.query);if(l){if(al(this.query)){let e=[];i.forEach(t=>e.push(t));let t=ab(this.query,e),n=new oS(aS(this.query));for(let e of t)n=n.add(e);i.forEach(e=>{n.has(e.key)||(s=s.delete(e.key),r.track({type:1,doc:e}))}),i=n}else{let e=this.sc(this.query);for(;i.size>l;){let t="F"===e?i.last():i.first();i=i.delete(t.key),s=s.delete(t.key),r.track({type:1,doc:t})}}}return{Yu:i,ec:r,Oo:a,mutatedKeys:s}}rc(e){return al(e)?aI(e)?.limit:e.limit||void 0}sc(e){if(al(e)){let t=aI(e);return t&&t.limit<0?"L":"F"}return e.limitType}tc(e,t){if(al(e)){let r=aI(e)?.limit;return[t.size===r?t.last():null,null]}return["F"===e.limitType&&t.size===this.rc(this.query)?t.last():null,"L"===e.limitType&&t.size===this.rc(this.query)?t.first():null]}nc(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,n){let s=this.Yu;this.Yu=e.Yu,this.mutatedKeys=e.mutatedKeys;let i=e.ec.yu();i.sort((e,t)=>(function(e,t){let r=e=>{switch(e){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return T(20277,{we:e})}};return r(e)-r(t)})(e.type,t.type)||this.Ju(e.doc,t.doc)),this._c(r),n=n??!1;let a=t&&!n?this.oc():[],o=0===this.Hu.size&&this.current&&!n?1:0,u=o!==this.ju;return(this.ju=o,0!==i.length||u)?{snapshot:new oC(this.query,e.Yu,s,i,e.mutatedKeys,0===o,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),ac:a}:{ac:a}}xu(e){return this.current&&"Offline"===e?(this.current=!1,this.applyChanges({Yu:this.Yu,ec:new oI,mutatedKeys:this.mutatedKeys,Oo:!1},!1)):{ac:[]}}uc(e){return!this.zu.has(e)&&!!this.Yu.has(e)&&!this.Yu.get(e).hasLocalMutations}_c(e){e&&(e.addedDocuments.forEach(e=>this.zu=this.zu.add(e)),e.modifiedDocuments.forEach(e=>{}),e.removedDocuments.forEach(e=>this.zu=this.zu.delete(e)),this.current=e.current)}oc(){if(!this.current)return[];let e=this.Hu;this.Hu=rn(),this.Yu.forEach(e=>{this.uc(e.key)&&(this.Hu=this.Hu.add(e.key))});let t=[];return e.forEach(e=>{this.Hu.has(e)||t.push(new oF(e))}),this.Hu.forEach(r=>{e.has(r)||t.push(new oM(r))}),t}cc(e){this.zu=e.Wo,this.Hu=rn();let t=this.Xu(e.documents);return this.applyChanges(t,!0)}lc(){return oC.fromInitialDocuments(this.query,this.Yu,this.mutatedKeys,0===this.ju,this.hasCachedResults)}}let oq="SyncEngine";class o${constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class oz{constructor(e){this.key=e,this.Ec=!1}}class oG{constructor(e,t,r,n,s,i){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=n,this.currentUser=s,this.maxConcurrentLimboResolutions=i,this.hc={},this.Tc=new t6(e=>ah(e),ad),this.Pc=new Map,this.Ic=new Set,this.Rc=new A(K.comparator),this.Ac=new Map,this.Vc=new aR,this.dc={},this.fc=new Map,this.mc=ax.bs(),this.onlineState="Unknown",this.gc=void 0}get isPrimaryClient(){return!0===this.gc}}async function oj(e,t,r=!0){let n;let s=ur(e),i=s.Tc.get(t);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),n=i.view.lc()):n=await oQ(s,t,r,!0),n}async function oK(e,t){let r=ur(e);await oQ(r,t,!0,!1)}async function oQ(e,t,r,n){var s,i;let a;let o=await (s=e.localStore,i=al(t)?t:tW(t),s.persistence.runTransaction("Allocate target","readwrite",e=>{let t;return s.V_.getTargetData(e,i).next(r=>r?(t=r,nT.resolve(t)):s.V_.allocateTargetId(e).next(r=>(t=new aw(i,r,"TargetPurposeListen",e.currentSequenceNumber),s.V_.addTargetData(e,t).next(()=>t))))}).then(e=>{let t=s.Lo.get(e.targetId);return(null===t||e.snapshotVersion.compareTo(t.snapshotVersion)>0)&&(s.Lo=s.Lo.insert(e.targetId,e),s.Bo.set(i,e.targetId)),e})),u=o.targetId,l=e.sharedClientState.addLocalQueryTarget(u,r);return n&&(a=await oW(e,t,u,"current"===l,o.resumeToken)),e.isPrimaryClient&&r&&a9(e.remoteStore,o),a}async function oW(e,t,r,n,s){e.yc=(t,r,n)=>(async function(e,t,r,n){let s=t.view.Xu(r);s.Oo&&(s=await aZ(e.localStore,t.query,!1).then(({documents:e})=>t.view.Xu(e,s)));let i=n&&n.targetChanges.get(t.targetId),a=n&&null!=n.targetMismatches.get(t.targetId),o=t.view.applyChanges(s,e.isPrimaryClient,i,a);return o5(e,t.targetId,o.ac),o.snapshot})(e,t,r,n);let i=await aZ(e.localStore,t,!0),a=new oB(t,i.Wo),o=a.Xu(i.documents),u=rh.createSynthesizedTargetChangeForCurrentChange(r,n&&"Offline"!==e.onlineState,s),l=a.applyChanges(o,e.isPrimaryClient,u);o5(e,r,l.ac);let c=new o$(t,r,a);return e.Tc.set(t,c),e.Pc.has(r)?e.Pc.get(r).push(t):e.Pc.set(r,[t]),l.snapshot}async function oH(e,t,r){let n=e.Tc.get(t),s=e.Pc.get(n.targetId);if(s.length>1)return e.Pc.set(n.targetId,s.filter(e=>!ad(e,t))),void e.Tc.delete(t);e.isPrimaryClient?(e.sharedClientState.removeLocalQueryTarget(n.targetId),e.sharedClientState.isActiveQueryTarget(n.targetId)||await aJ(e.localStore,n.targetId,!1).then(()=>{e.sharedClientState.clearQueryState(n.targetId),r&&a5(e.remoteStore,n.targetId),o6(e,n.targetId)}).catch(nE)):(o6(e,n.targetId),await aJ(e.localStore,n.targetId,!0))}async function oY(e,t){let r=e.Tc.get(t),n=e.Pc.get(r.targetId);e.isPrimaryClient&&1===n.length&&(e.sharedClientState.removeLocalQueryTarget(r.targetId),a5(e.remoteStore,r.targetId))}async function oX(e,t,r){var n;let s=(e.remoteStore.remoteSyncer.applySuccessfulWrite=o1.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=o2.bind(null,e),e);try{let e;let i=await function(e,t){let r,n;let s=er.now(),i=t.reduce((e,t)=>e.add(t.key),rn());return e.persistence.runTransaction("Locally write mutations","readwrite",a=>{let o=t9,u=rn();return e.ko.getEntries(a,i).next(e=>{(o=e).forEach((e,t)=>{t.isValidDocument()||(u=u.add(e))})}).next(()=>e.localDocuments.getOverlayedDocuments(a,o)).next(n=>{r=n;let i=[];for(let e of t){let t=function(e,t){let r=null;for(let n of e.fieldTransforms){let e=t.data.field(n.field),s=eZ(n.transform,e||null);null!=s&&(null===r&&(r=eW.empty()),r.set(n.field,s))}return r||null}(e,r.get(e.key).overlayedDocument);null!=t&&i.push(new th(e.key,t,function e(t){let r=[];return G(t.fields,(t,n)=>{let s=new q([t]);if(ez(n)){let t=e(n.mapValue).fields;if(0===t.length)r.push(s);else for(let e of t)r.push(s.child(e))}else r.push(s)}),new $(r)}(t.value.mapValue),ts.exists(!0)))}return e.mutationQueue.addMutationBatch(a,s,i,t)}).next(t=>{n=t;let s=t.applyToLocalDocumentSet(r,u);return e.documentOverlayCache.saveOverlays(a,t.batchId,s)})}).then(()=>({batchId:n.batchId,changes:t7(r)}))}(s.localStore,t);s.sharedClientState.addPendingMutation(i.batchId),n=i.batchId,(e=s.dc[s.currentUser.toKey()])||(e=new A(S)),e=e.insert(n,r),s.dc[s.currentUser.toKey()]=e,await o7(s,i.changes),await ol(s.remoteStore)}catch(t){let e=oT(t,"Failed to persist write");r.reject(e)}}async function oJ(e,t){try{let r=await function(e,t){let r=t.snapshotVersion,n=e.Lo;return e.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{var i;let a,o;let u=e.ko.newChangeBuffer({trackRemovals:!0});n=e.Lo;let l=[];t.targetChanges.forEach((i,a)=>{var o;let u=n.get(a);if(!u)return;l.push(e.V_.removeMatchingKeys(s,i.removedDocuments,a).next(()=>e.V_.addMatchingKeys(s,i.addedDocuments,a)));let c=u.withSequenceNumber(s.currentSequenceNumber);null!==t.targetMismatches.get(a)?c=c.withResumeToken(es.EMPTY_BYTE_STRING,tR.min()).withLastLimboFreeSnapshotVersion(tR.min()):i.resumeToken.approximateByteSize()>0&&(c=c.withResumeToken(i.resumeToken,r)),n=n.insert(a,c),o=c,(0===u.resumeToken.approximateByteSize()||o.snapshotVersion.toMicroseconds()-u.snapshotVersion.toMicroseconds()>=3e8||i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size>0)&&l.push(e.V_.updateTargetData(s,c))});let c=t9,h=rn();if(t.documentUpdates.forEach(r=>{t.resolvedLimboDocuments.has(r)&&l.push(e.persistence.referenceDelegate.updateLimboDocument(s,r))}),l.push((i=t.documentUpdates,a=rn(),o=rn(),i.forEach(e=>a=a.add(e)),u.getEntries(s,a).next(e=>{let t=t9;return i.forEach((r,n)=>{let s=e.get(r);n.isFoundDocument()!==s.isFoundDocument()&&(o=o.add(r)),n.isNoDocument()&&n.version.isEqual(tR.min())?(u.removeEntry(r,n.readTime),t=t.insert(r,n)):!s.isValidDocument()||n.version.compareTo(s.version)>0||0===n.version.compareTo(s.version)&&s.hasPendingWrites?(u.addEntry(n),t=t.insert(r,n)):w(aW,"Ignoring outdated watch update for ",r,". Current version:",s.version," Watch version:",n.version)}),{Ko:t,Qo:o}})).next(e=>{c=e.Ko,h=e.Qo})),!r.isEqual(tR.min())){let t=e.V_.getLastRemoteSnapshotVersion(s).next(t=>e.V_.setTargetsMetadata(s,s.currentSequenceNumber,r));l.push(t)}return nT.waitFor(l).next(()=>u.apply(s)).next(()=>e.localDocuments.getLocalViewOfDocuments(s,c,h)).next(()=>c)}).then(t=>(e.Lo=n,t))}(e.localStore,t);t.targetChanges.forEach((t,r)=>{let n=e.Ac.get(r);n&&(b(t.addedDocuments.size+t.modifiedDocuments.size+t.removedDocuments.size<=1,22616),t.addedDocuments.size>0?n.Ec=!0:t.modifiedDocuments.size>0?b(n.Ec,14607):t.removedDocuments.size>0&&(b(n.Ec,42227),n.Ec=!1))}),await o7(e,r,t)}catch(e){await nE(e)}}function oZ(e,t,r){var n;if(e.isPrimaryClient&&0===r||!e.isPrimaryClient&&1===r){let r;let s=[];e.Tc.forEach((e,r)=>{let n=r.view.xu(t);n.snapshot&&s.push(n.snapshot)}),(n=e.eventManager).onlineState=t,r=!1,n.queries.forEach((e,n)=>{for(let e of n.bu)e.xu(t)&&(r=!0)}),r&&oO(n),s.length&&e.hc.Tn(s),e.onlineState=t,e.isPrimaryClient&&e.sharedClientState.setOnlineState(t)}}async function o0(e,t,r){e.sharedClientState.updateQueryState(t,"rejected",r);let n=e.Ac.get(t),s=n&&n.key;if(s){let r=new A(K.comparator);r=r.insert(s,tP.newNoDocument(s,tR.min()));let n=rn().add(s),i=new rc(tR.min(),new Map,new A(S),r,t9,n);await oJ(e,i),e.Rc=e.Rc.remove(s),e.Ac.delete(t),o8(e)}else await aJ(e.localStore,t,!1).then(()=>o6(e,t,r)).catch(nE)}async function o1(e,t){var r;let n=t.batch.batchId;try{let s=await (r=e.localStore).persistence.runTransaction("Acknowledge batch","readwrite-primary",e=>{let n=t.batch.keys(),s=r.ko.newChangeBuffer({trackRemovals:!0});return(function(e,t,r,n){let s=r.batch,i=s.keys(),a=nT.resolve();return i.forEach(e=>{a=a.next(()=>n.getEntry(t,e)).next(t=>{let i=r.docVersions.get(e);b(null!==i,48541),0>t.version.compareTo(i)&&(s.applyToRemoteDocument(t,r),t.isValidDocument()&&(t.setReadTime(r.commitVersion),n.addEntry(t)))})}),a.next(()=>e.mutationQueue.removeMutationBatch(t,s))})(r,e,t,s).next(()=>s.apply(e)).next(()=>r.mutationQueue.performConsistencyCheck(e)).next(()=>r.documentOverlayCache.removeOverlaysForBatchId(e,n,t.batch.batchId)).next(()=>r.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,function(e){let t=rn();for(let r=0;r<e.mutationResults.length;++r)e.mutationResults[r].transformResults.length>0&&(t=t.add(e.batch.mutations[r].key));return t}(t))).next(()=>r.localDocuments.getDocuments(e,n))});o4(e,n,null),o3(e,n),e.sharedClientState.updateMutationState(n,"acknowledged"),await o7(e,s)}catch(e){await nE(e)}}async function o2(e,t,r){var n;try{let s=await (n=e.localStore).persistence.runTransaction("Reject batch","readwrite-primary",e=>{let r;return n.mutationQueue.lookupMutationBatch(e,t).next(t=>(b(null!==t,37113),r=t.keys(),n.mutationQueue.removeMutationBatch(e,t))).next(()=>n.mutationQueue.performConsistencyCheck(e)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(e,r,t)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,r)).next(()=>n.localDocuments.getDocuments(e,r))});o4(e,t,r),o3(e,t),e.sharedClientState.updateMutationState(t,"rejected",r),await o7(e,s)}catch(e){await nE(e)}}function o3(e,t){(e.fc.get(t)||[]).forEach(e=>{e.resolve()}),e.fc.delete(t)}function o4(e,t,r){let n=e.dc[e.currentUser.toKey()];if(n){let s=n.get(t);s&&(r?s.reject(r):s.resolve(),n=n.remove(t)),e.dc[e.currentUser.toKey()]=n}}function o6(e,t,r=null){for(let n of(e.sharedClientState.removeLocalQueryTarget(t),e.Pc.get(t)))e.Tc.delete(n),r&&e.hc.wc(n,r);e.Pc.delete(t),e.isPrimaryClient&&e.Vc.e_(t).forEach(t=>{e.Vc.containsKey(t)||o9(e,t)})}function o9(e,t){e.Ic.delete(t.path.canonicalString());let r=e.Rc.get(t);null!==r&&(a5(e.remoteStore,r),e.Rc=e.Rc.remove(t),e.Ac.delete(r),o8(e))}function o5(e,t,r){for(let n of r)n instanceof oM?(e.Vc.addReference(n.key,t),function(e,t){let r=t.key,n=r.path.canonicalString();e.Rc.get(r)||e.Ic.has(n)||(w(oq,"New document in limbo: "+r),e.Ic.add(n),o8(e))}(e,n)):n instanceof oF?(w(oq,"Document no longer in limbo: "+n.key),e.Vc.removeReference(n.key,t),e.Vc.containsKey(n.key)||o9(e,n.key)):T(19791,{bc:n})}function o8(e){for(;e.Ic.size>0&&e.Rc.size<e.maxConcurrentLimboResolutions;){let t=e.Ic.values().next().value;e.Ic.delete(t);let r=new K(F.fromString(t)),n=e.mc.next();e.Ac.set(n,new oz(r)),e.Rc=e.Rc.insert(r,n),a9(e.remoteStore,new aw(tW(new tG(r.path)),n,"TargetPurposeLimboResolution",nv.wn))}}async function o7(e,t,r){let n=[],s=[],i=[];e.Tc.isEmpty()||(e.Tc.forEach((a,o)=>{i.push(e.yc(o,t,r).then(t=>{if((t||r)&&e.isPrimaryClient){let n=t?!t.fromCache:r?.targetChanges.get(o.targetId)?.current;e.sharedClientState.updateQueryState(o.targetId,n?"current":"not-current")}if(t){n.push(t);let e=aG.mo(o.targetId,t);s.push(e)}}))}),await Promise.all(i),e.hc.Tn(n),await async function(e,t){try{await e.persistence.runTransaction("notifyLocalViewChanges","readwrite",r=>nT.forEach(t,t=>nT.forEach(t.Vo,n=>e.persistence.referenceDelegate.addReference(r,t.targetId,n)).next(()=>nT.forEach(t.fo,n=>e.persistence.referenceDelegate.removeReference(r,t.targetId,n)))))}catch(e){if(!nx(e))throw e;w(aW,"Failed to update sequence numbers: "+e)}for(let r of t){let t=r.targetId;if(!r.fromCache){let r=e.Lo.get(t),n=r.snapshotVersion,s=r.withLastLimboFreeSnapshotVersion(n);e.Lo=e.Lo.insert(t,s)}}}(e.localStore,s))}async function ue(e,t){var r;if(!e.currentUser.isEqual(t)){w(oq,"User change. New user:",t.toKey());let n=await aY(e.localStore,t);e.currentUser=t,r="'waitForPendingWrites' promise is rejected due to a user change.",e.fc.forEach(e=>{e.forEach(e=>{e.reject(new O(P.CANCELLED,r))})}),e.fc.clear(),e.sharedClientState.handleUserChange(t,n.removedBatchIds,n.addedBatchIds),await o7(e,n.$o)}}function ut(e,t){let r=e.Ac.get(t);if(r&&r.Ec)return rn().add(r.key);{let r=rn(),n=e.Pc.get(t);if(!n)return r;for(let t of n??[]){let n=e.Tc.get(t);r=r.unionWith(n.view.Zu)}return r}}function ur(e){return e.remoteStore.remoteSyncer.applyRemoteEvent=oJ.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=ut.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=o0.bind(null,e),e.hc.Tn=oR.bind(null,e.eventManager),e.hc.wc=oP.bind(null,e.eventManager),e}class un{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=rj(e.databaseInfo.databaseId),this.sharedClientState=this.vc(e),this.persistence=this.Dc(e),await this.persistence.start(),this.localStore=this.xc(e),this.gcScheduler=this.Cc(e,this.localStore),this.indexBackfillerScheduler=this.Fc(e,this.localStore)}Cc(e,t){return null}Fc(e,t){return null}xc(e){var t;return t=this.persistence,new aH(t,new aQ,e.initialUser,this.serializer)}Dc(e){return new aB(a$.b_,this.serializer)}vc(e){return new ob}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}un.provider={build:()=>new un};class us extends un{constructor(e){super(),this.cacheSizeBytes=e}Cc(e,t){return b(this.persistence.referenceDelegate instanceof az,46915),new nI(this.persistence.referenceDelegate.garbageCollector,e.asyncQueue,t)}Dc(e){let t=void 0!==this.cacheSizeBytes?nw.withCacheSize(this.cacheSizeBytes):nw.DEFAULT;return new aB(e=>az.b_(e,t),this.serializer)}}class ui{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=e=>oZ(this.syncEngine,e,1),this.remoteStore.remoteSyncer.handleCredentialChange=ue.bind(null,this.syncEngine),await oy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new oA}createDatastore(e){let t=rj(e.databaseInfo.databaseId),r=new nu(e.databaseInfo);return new np(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){var t;return t=this.localStore,new a2(t,this.datastore,e.asyncQueue,e=>oZ(this.syncEngine,e,0),r7.Ye()?new r7:new r5)}createSyncEngine(e,t){return function(e,t,r,n,s,i,a){let o=new oG(e,t,r,n,s,i);return a&&(o.gc=!0),o}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await async function(e){w(a1,"RemoteStore shutting down."),e.la.add(5),await a4(e),e.ha.shutdown(),e.Ta.set("Unknown")}(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}ui.provider={build:()=>new ui};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ua="FirestoreClient";class uo{constructor(e,t,r,n,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this._databaseInfo=n,this.user=rY.UNAUTHENTICATED,this.clientId=N.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async e=>{w(ua,"Received user=",e.uid),await this.authCredentialListener(e),this.user=e}),this.appCheckCredentials.start(r,e=>(w(ua,"Received new app check token=",e),this.appCheckCredentialListener(e,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new rX;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(r){let t=oT(r,"Failed to shutdown persistence");e.reject(t)}}),e.promise}}async function uu(e,t){e.asyncQueue.verifyOperationInProgress(),w(ua,"Initializing OfflineComponentProvider");let r=e.configuration;await t.initialize(r);let n=r.initialUser;e.setCredentialChangeListener(async e=>{n.isEqual(e)||(await aY(t.localStore,e),n=e)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function ul(e,t){e.asyncQueue.verifyOperationInProgress();let r=await uc(e);w(ua,"Initializing OnlineComponentProvider"),await t.initialize(r,e.configuration),e.setCredentialChangeListener(e=>og(t.remoteStore,e)),e.setAppCheckTokenChangeListener((e,r)=>og(t.remoteStore,r)),e._onlineComponents=t}async function uc(e){if(!e._offlineComponents){if(e._uninitializedComponentsProvider){w(ua,"Using user provided OfflineComponentProvider");try{await uu(e,e._uninitializedComponentsProvider._offline)}catch(t){if(!("FirebaseError"===t.name?t.code===P.FAILED_PRECONDITION||t.code===P.UNIMPLEMENTED:!("undefined"!=typeof DOMException&&t instanceof DOMException)||22===t.code||20===t.code||11===t.code))throw t;_("Error using user provided cache. Falling back to memory cache: "+t),await uu(e,new un)}}else w(ua,"Using default OfflineComponentProvider"),await uu(e,new us(void 0))}return e._offlineComponents}async function uh(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(w(ua,"Using user provided OnlineComponentProvider"),await ul(e,e._uninitializedComponentsProvider._online)):(w(ua,"Using default OnlineComponentProvider"),await ul(e,new ui))),e._onlineComponents}async function ud(e){let t=await uh(e),r=t.eventManager;return r.onListen=oj.bind(null,t.syncEngine),r.onUnlisten=oH.bind(null,t.syncEngine),r.onFirstRemoteStoreListen=oK.bind(null,t.syncEngine),r.onLastRemoteStoreUnlisten=oY.bind(null,t.syncEngine),r}function um(e,t,r={}){let n=new rX;return e.asyncQueue.enqueueAndForget(async()=>(function(e,t,r,n,s){let i=new o_({next:r=>{i.Va(),t.enqueueAndForget(()=>oL(e,a)),r.fromCache&&"server"===n.source?s.reject(new O(P.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):s.resolve(r)},error:e=>s.reject(e)}),a=new oU(r instanceof sR?function(e,t){let r=function(e){let t=!1,r=[];for(let n of e)if(n instanceof sD){if(t=!0,n.orderings.some(e=>e.expr instanceof su&&e.expr.fieldName===U))r.push(n);else{let e=n.orderings.map(e=>e);e.push(sl(U).ascending()),r.push(new sD(e,{}))}}else n instanceof sC&&(t||(r.push(new sD([sl(U).ascending()],{})),t=!0)),r.push(n);return t||r.push(new sD([sl(U).ascending()],{})),r}(e.stages);if(e.userDataReader){let t=e.userDataReader.createContext(3,"toCorePipeline");r.forEach(e=>e._readUserData(t))}return new sP(e.userDataReader.serializer,r,void 0)}(r):r,i,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return ok(e,a)})(await ud(e),e.asyncQueue,t,r,n)),n.promise}function uf(e,t){let r=new rX;return e.asyncQueue.enqueueAndForget(async()=>oX(await uh(e).then(e=>e.syncEngine),t,r)),r.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let up=class{constructor(e,t,r,n,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=n,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new nL(this._firestore,this._converter,this._key)}exists(){return null!==this._document}data(){if(this._document){if(this._converter){let e=new ug(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(n2("DocumentSnapshot.get",e));if(null!==t)return this._userDataWriter.convertValue(t)}}},ug=class extends up{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uy{convertValue(e,t="none"){switch(eV(e)){case 0:return null;case 1:return e.booleanValue;case 2:return eo(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(eu(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw T(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return G(e,(e,n)=>{r[e]=this.convertValue(n,t)}),r}convertVectorValue(e){return new nU(e.fields?.[eN].arrayValue?.values?.map(e=>eo(e.doubleValue)))}convertGeoPoint(e){return new rH(eo(e.latitude),eo(e.longitude))}convertArray(e,t){return(e.values||[]).map(e=>this.convertValue(e,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=ef(e);return null==r?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ep(e));default:return null}}convertTimestamp(e){let t=ea(e);return new er(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=F.fromString(e);b(rq(r),9688,{name:e});let n=new ew(r.get(1),r.get(3)),s=new K(r.popFirst(5));return n.isEqual(t)||v(`A document reference to ${s} refers to a different database (${n.projectId}/${n.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uw(e,t,r){return e?r&&(r.merge||r.mergeFields)?e.toFirestore(t,r):e.toFirestore(t):t}class uv extends uy{constructor(e){super(),this.firestore=e}convertBytes(e){return new rK(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new nL(this.firestore,null,t)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let u_="AsyncQueue";class uE{constructor(e=Promise.resolve()){this.$c=[],this.Kc=!1,this.Qc=[],this.Wc=null,this.Gc=!1,this.zc=!1,this.jc=[],this.Ht=new nl(this,"async_queue_retry"),this.Hc=()=>{let e=oN();e&&w(u_,"Visibility state changed to "+e.visibilityState),this.Ht.$t()},this.Jc=e;let t=oN();t&&"function"==typeof t.addEventListener&&t.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Yc(),this.Zc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;let t=oN();t&&"function"==typeof t.removeEventListener&&t.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Yc(),this.Kc)return new Promise(()=>{});let t=new rX;return this.Zc(()=>this.Kc&&this.zc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.$c.push(e),this.Xc()))}async Xc(){if(0!==this.$c.length){try{await this.$c[0](),this.$c.shift(),this.Ht.reset()}catch(e){if(!nx(e))throw e;w(u_,"Operation failed with retryable error: "+e)}this.$c.length>0&&this.Ht.kt(()=>this.Xc())}}Zc(e){let t=this.Jc.then(()=>(this.Gc=!0,e().catch(e=>{throw this.Wc=e,this.Gc=!1,v("INTERNAL UNHANDLED ERROR: ",uT(e)),e}).then(e=>(this.Gc=!1,e))));return this.Jc=t,t}enqueueAfterDelay(e,t,r){this.Yc(),this.jc.indexOf(e)>-1&&(t=0);let n=oE.createAndSchedule(this,e,t,r,e=>this.el(e));return this.Qc.push(n),n}Yc(){this.Wc&&T(47125,{tl:uT(this.Wc)})}verifyOperationInProgress(){}async nl(){let e;do e=this.Jc,await e;while(e!==this.Jc)}rl(e){for(let t of this.Qc)if(t.timerId===e)return!0;return!1}il(e){return this.nl().then(()=>{for(let t of(this.Qc.sort((e,t)=>e.targetTimeMs-t.targetTimeMs),this.Qc))if(t.skipDelay(),"all"!==e&&t.timerId===e)break;return this.nl()})}sl(e){this.jc.push(e)}el(e){let t=this.Qc.indexOf(e);this.Qc.splice(t,1)}}function uT(e){let t=e.message||"";return e.stack&&(t=e.stack.includes(e.message)?e.stack:e.message+"\n"+e.stack),t}class ux extends nD{constructor(e,t,r,n){super(e,t,r,n),this.type="firestore",this._queue=new uE,this._persistenceKey=n?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new uE(e),this._firestoreClient=void 0,await e}}}function ub(e,t){let r="object"==typeof e?e:(0,o.Mq)(),n=(0,o.qX)(r,"firestore").getImmediate({identifier:"string"==typeof e?e:t||ey});if(!n._initialized){let e=(0,u.P0)("firestore");e&&function(e,t,r,n={}){e=J(e,nD);let s=(0,u.Xx)(t),i=e._getSettings(),a={...i,emulatorOptions:e._getEmulatorOptions()},o=`${t}:${r}`;s&&(0,u.Uo)(`https://${o}`),i.host!==nV&&i.host!==o&&_("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let l={...i,host:o,ssl:s,emulatorOptions:n};if(!(0,u.vZ)(l,a)&&(e._setSettings(l),n.mockUserToken)){let t,r;if("string"==typeof n.mockUserToken)t=n.mockUserToken,r=rY.MOCK_USER;else{t=(0,u.Sg)(n.mockUserToken,e._app?.options.projectId);let s=n.mockUserToken.sub||n.mockUserToken.user_id;if(!s)throw new O(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");r=new rY(s)}e._authCredentials=new r0(new rJ(t,r))}}(n,...e)}return n}function uN(e){if(e._terminated)throw new O(P.FAILED_PRECONDITION,"The client has already been terminated.");return e._firestoreClient||function(e){var t,r,n,s;let i=e._freezeSettings(),a=(t=e._databaseId,r=e._app?.options.appId||"",n=e._persistenceKey,s=e._app?.options.apiKey,new eg(t,r,n,i.host,i.ssl,i.experimentalForceLongPolling,i.experimentalAutoDetectLongPolling,r9(i.experimentalLongPollingOptions),i.useFetchStreams,i.isUsingEmulator,s,i._customHeaders,i.grpcFlowControlWindow));e._componentsProvider||i.localCache?._offlineComponentProvider&&i.localCache?._onlineComponentProvider&&(e._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),e._firestoreClient=new uo(e._authCredentials,e._appCheckCredentials,e._queue,a,e._componentsProvider&&function(e){let t=e?._online.build();return{_offline:e?._offline.build(t),_online:t}}(e._componentsProvider))}(e),e._firestoreClient}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uS extends uy{constructor(e){super(),this.firestore=e}convertBytes(e){return new rK(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new nL(this.firestore,null,t)}}class uI{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class uC extends up{constructor(e,t,r,n,s,i){super(e,t,r,n,i),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new uV(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(n2("DocumentSnapshot.get",e));if(null!==r)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new O(P.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=uC._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),e&&e.isValidDocument()&&e.isFoundDocument()&&(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED")),t}}uC._jsonSchemaVersion="firestore/documentSnapshot/1.0",uC._jsonSchema={type:ee("string",uC._jsonSchemaVersion),bundleSource:ee("string","DocumentSnapshot"),bundleName:ee("string"),bundle:ee("string")};class uV extends uC{data(e={}){return super.data(e)}}class uA{constructor(e,t,r,n){this._firestore=e,this._userDataWriter=t,this._snapshot=n,this.metadata=new uI(n.hasPendingWrites,n.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return 0===this.size}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new uV(this._firestore,this._userDataWriter,r.key,r,new uI(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new O(P.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(e,t){if(e._snapshot.oldDocs.isEmpty()){let t=0;return e._snapshot.docChanges.map(r=>{al(e._snapshot.query)?aS(e._snapshot.query):t2(e.query._query);let n=new uV(e._firestore,e._userDataWriter,r.doc.key,r.doc,new uI(e._snapshot.mutatedKeys.has(r.doc.key),e._snapshot.fromCache),e.query.converter);return r.doc,{type:"added",doc:n,oldIndex:-1,newIndex:t++}})}{let r=e._snapshot.oldDocs;return e._snapshot.docChanges.filter(e=>t||3!==e.type).map(t=>{let n=new uV(e._firestore,e._userDataWriter,t.doc.key,t.doc,new uI(e._snapshot.mutatedKeys.has(t.doc.key),e._snapshot.fromCache),e.query.converter),s=-1,i=-1;return 0!==t.type&&(s=r.indexOf(t.doc.key),r=r.delete(t.doc.key)),1!==t.type&&(i=(r=r.add(t.doc)).indexOf(t.doc.key)),{type:function(e){switch(e){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return T(61501,{type:e})}}(t.type),doc:n,oldIndex:s,newIndex:i}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new O(P.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=uA._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=N.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],n=[];return this.docs.forEach(e=>{null!==e._document&&(t.push(e._document),r.push(this._userDataWriter.convertObjectMap(e._document.data.value.mapValue.fields,"previous")),n.push(e.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uA._jsonSchemaVersion="firestore/querySnapshot/1.0",uA._jsonSchema={type:ee("string",uA._jsonSchemaVersion),bundleSource:ee("string","QuerySnapshot"),bundleName:ee("string"),bundle:ee("string")}}}]);