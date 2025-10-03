(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[531],{2898:function(e,r,n){"use strict";n.d(r,{Z:function(){return createLucideIcon}});var l=n(2265),c={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let toKebabCase=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),createLucideIcon=(e,r)=>{let n=(0,l.forwardRef)(({color:n="currentColor",size:d=24,strokeWidth:h=2,absoluteStrokeWidth:f,children:x,...g},y)=>(0,l.createElement)("svg",{ref:y,...c,width:d,height:d,stroke:n,strokeWidth:f?24*Number(h)/Number(d):h,className:`lucide lucide-${toKebabCase(e)}`,...g},[...r.map(([e,r])=>(0,l.createElement)(e,r)),...(Array.isArray(x)?x:[x])||[]]));return n.displayName=`${e}`,n}},1981:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]])},3067:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},8291:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},3008:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]])},6141:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]])},8438:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]])},5432:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]])},6654:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]])},2549:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},5427:function(e,r,n){Promise.resolve().then(n.bind(n,3957))},3957:function(e,r,n){"use strict";n.r(r),n.d(r,{default:function(){return PictureTestPage}});var l=n(7437),c=n(2265),d=n(3067),h=n(6141),f=n(8438),x=n(6654),g=n(3008),y=n(5432),b=n(2898);let w=(0,b.Z)("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var N=n(2549),k=n(8291),_=n(1981),C=n(4033),E=n(5925);function PictureTestPage(){var e;let r=(0,C.useRouter)(),n=(0,c.useRef)(null),b=(0,c.useRef)(null),[L,S]=(0,c.useState)(0),[O,R]=(0,c.useState)(!1),[P,A]=(0,c.useState)(null),[z,F]=(0,c.useState)([]),[U,H]=(0,c.useState)(300),[B,Y]=(0,c.useState)(!1),V=[{id:1,title:"Clock Drawing Test",description:"Draw a clock showing 10 minutes past 11",instructions:"Draw a clock face with numbers and hands showing 10 minutes past 11. Take your time and be as accurate as possible.",type:"drawing",timeLimit:300,image:"/images/clock-example.jpg"},{id:2,title:"House Drawing Test",description:"Draw a simple house with basic features",instructions:"Draw a house with a roof, walls, door, and at least two windows. Include any other details you think are important.",type:"drawing",timeLimit:240,image:"/images/house-example.jpg"},{id:3,title:"Face Recognition Test",description:"Identify emotions in facial expressions",instructions:"Look at the following images and identify the emotion shown in each face. Select the most appropriate emotion from the options provided.",type:"recognition",timeLimit:180,images:[{url:"/images/face1.jpg",emotion:"happy",options:["happy","sad","angry","surprised"]},{url:"/images/face2.jpg",emotion:"sad",options:["happy","sad","angry","surprised"]},{url:"/images/face3.jpg",emotion:"angry",options:["happy","sad","angry","surprised"]}]},{id:4,title:"Object Recognition Test",description:"Identify common objects in images",instructions:"Look at the following images and identify what object is shown. Select the correct answer from the multiple choice options.",type:"recognition",timeLimit:120,images:[{url:"/images/object1.jpg",object:"apple",options:["apple","orange","banana","grape"]},{url:"/images/object2.jpg",object:"car",options:["car","truck","bus","motorcycle"]},{url:"/images/object3.jpg",object:"book",options:["book","magazine","newspaper","notebook"]}]}];(0,c.useEffect)(()=>{let e;return B&&U>0&&(e=setInterval(()=>{H(e=>e<=1?(handleTestComplete(),0):e-1)},1e3)),()=>clearInterval(e)},[B,U]);let formatTime=e=>"".concat(Math.floor(e/60),":").concat((e%60).toString().padStart(2,"0")),handleTestComplete=()=>{Y(!1);let e={testId:V[L].id,testName:V[L].title,completed:!0,timeSpent:V[L].timeLimit-U,timestamp:new Date().toISOString()};F(r=>[...r,e]),E.default.success("Test completed! Great job.")},handleDrawingEnd=()=>{R(!1)},clearCanvas=()=>{let e=n.current;if(!e)return;let r=e.getContext("2d");r&&r.clearRect(0,0,e.width,e.height)},X=V[L];return(0,l.jsxs)("div",{className:"min-h-screen bg-bg",children:[(0,l.jsx)("div",{className:"bg-white shadow-sm border-b border-gray-200",children:(0,l.jsx)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6",children:(0,l.jsxs)("div",{className:"flex items-center justify-between",children:[(0,l.jsxs)("div",{className:"flex items-center",children:[(0,l.jsx)("button",{onClick:()=>r.back(),className:"mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors",children:(0,l.jsx)(d.Z,{className:"w-5 h-5 text-gray-600"})}),(0,l.jsxs)("div",{children:[(0,l.jsx)("h1",{className:"text-2xl font-bold text-dark",children:"Picture Tests"}),(0,l.jsx)("p",{className:"text-gray-600",children:"Visual and spatial cognitive assessments"})]})]}),(0,l.jsxs)("div",{className:"flex items-center space-x-4",children:[(0,l.jsxs)("div",{className:"flex items-center text-sm text-gray-600",children:[(0,l.jsx)(h.Z,{className:"w-4 h-4 mr-1"}),formatTime(U)]}),(0,l.jsxs)("div",{className:"text-sm text-gray-600",children:["Test ",L+1," of ",V.length]})]})]})})}),(0,l.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[(0,l.jsxs)("div",{className:"mb-8",children:[(0,l.jsxs)("div",{className:"flex items-center justify-between mb-2",children:[(0,l.jsx)("span",{className:"text-sm font-medium text-gray-600",children:"Progress"}),(0,l.jsxs)("span",{className:"text-sm font-medium text-gray-600",children:[Math.round((L+1)/V.length*100),"%"]})]}),(0,l.jsx)("div",{className:"w-full bg-gray-200 rounded-full h-2",children:(0,l.jsx)("div",{className:"bg-primary h-2 rounded-full transition-all duration-300",style:{width:"".concat((L+1)/V.length*100,"%")}})})]}),(0,l.jsxs)("div",{className:"grid lg:grid-cols-2 gap-8",children:[(0,l.jsxs)("div",{className:"space-y-6",children:[(0,l.jsxs)("div",{className:"card",children:[(0,l.jsxs)("div",{className:"flex items-center mb-4",children:[(0,l.jsx)("div",{className:"p-2 bg-primary/10 rounded-lg mr-3",children:(0,l.jsx)(f.Z,{className:"w-6 h-6 text-primary"})}),(0,l.jsxs)("div",{children:[(0,l.jsx)("h2",{className:"text-xl font-bold text-dark",children:X.title}),(0,l.jsx)("p",{className:"text-gray-600",children:X.description})]})]}),(0,l.jsxs)("div",{className:"bg-soft/20 rounded-lg p-4 mb-4",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-2",children:"Instructions:"}),(0,l.jsx)("p",{className:"text-gray-700",children:X.instructions})]}),(0,l.jsxs)("div",{className:"flex items-center justify-between text-sm text-gray-600 mb-4",children:[(0,l.jsxs)("div",{className:"flex items-center",children:[(0,l.jsx)(h.Z,{className:"w-4 h-4 mr-1"}),"Time Limit: ",formatTime(X.timeLimit)]}),(0,l.jsxs)("div",{className:"flex items-center",children:[(0,l.jsx)(x.Z,{className:"w-4 h-4 mr-1"}),"drawing"===X.type?"Drawing Test":"Recognition Test"]})]}),!B&&(0,l.jsx)("button",{onClick:()=>{Y(!0),H(V[L].timeLimit),E.default.success("Picture test started! Take your time and do your best.")},className:"w-full btn-primary py-3 text-lg font-semibold",children:"Start Test"})]}),z.length>0&&(0,l.jsxs)("div",{className:"card",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-4",children:"Completed Tests"}),(0,l.jsx)("div",{className:"space-y-2",children:z.map((e,r)=>(0,l.jsxs)("div",{className:"flex items-center justify-between p-2 bg-green-50 rounded-lg",children:[(0,l.jsxs)("div",{className:"flex items-center",children:[(0,l.jsx)(g.Z,{className:"w-4 h-4 text-green-600 mr-2"}),(0,l.jsx)("span",{className:"text-sm font-medium text-dark",children:e.testName})]}),(0,l.jsx)("span",{className:"text-xs text-gray-600",children:formatTime(e.timeSpent)})]},r))})]})]}),(0,l.jsxs)("div",{className:"space-y-6",children:["drawing"===X.type?(0,l.jsxs)("div",{className:"card",children:[(0,l.jsxs)("div",{className:"flex items-center justify-between mb-4",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark",children:"Drawing Canvas"}),(0,l.jsxs)("div",{className:"flex space-x-2",children:[(0,l.jsxs)("button",{onClick:clearCanvas,className:"px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors",children:[(0,l.jsx)(y.Z,{className:"w-4 h-4 mr-1 inline"}),"Clear"]}),(0,l.jsxs)("button",{onClick:()=>{var e;return null===(e=b.current)||void 0===e?void 0:e.click()},className:"px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors",children:[(0,l.jsx)(w,{className:"w-4 h-4 mr-1 inline"}),"Upload"]})]})]}),P?(0,l.jsxs)("div",{className:"relative",children:[(0,l.jsx)("img",{src:P,alt:"Uploaded drawing",className:"w-full h-96 object-contain border border-gray-300 rounded-lg bg-white"}),(0,l.jsx)("button",{onClick:()=>A(null),className:"absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors",children:(0,l.jsx)(N.Z,{className:"w-4 h-4"})})]}):(0,l.jsxs)("div",{className:"relative",children:[(0,l.jsx)("canvas",{ref:n,width:600,height:400,className:"w-full h-96 border-2 border-gray-300 rounded-lg cursor-crosshair bg-white",onMouseDown:e=>{R(!0);let r=n.current;if(!r)return;let l=r.getBoundingClientRect(),c=r.getContext("2d");c&&(c.beginPath(),c.moveTo(e.clientX-l.left,e.clientY-l.top))},onMouseMove:e=>{if(!O)return;let r=n.current;if(!r)return;let l=r.getBoundingClientRect(),c=r.getContext("2d");c&&(c.lineTo(e.clientX-l.left,e.clientY-l.top),c.stroke())},onMouseUp:handleDrawingEnd,onMouseLeave:handleDrawingEnd}),(0,l.jsx)("div",{className:"absolute top-2 left-2 text-sm text-gray-500 bg-white/80 px-2 py-1 rounded",children:"Click and drag to draw"})]}),(0,l.jsx)("input",{ref:b,type:"file",accept:"image/*",onChange:e=>{var r;let n=null===(r=e.target.files)||void 0===r?void 0:r[0];if(n){let e=new FileReader;e.onload=e=>{var r;A(null===(r=e.target)||void 0===r?void 0:r.result)},e.readAsDataURL(n)}},className:"hidden"})]}):(0,l.jsxs)("div",{className:"card",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-4",children:"Recognition Test"}),(0,l.jsx)("div",{className:"space-y-4",children:null===(e=X.images)||void 0===e?void 0:e.map((e,r)=>(0,l.jsx)("div",{className:"border border-gray-200 rounded-lg p-4",children:(0,l.jsxs)("div",{className:"flex items-center space-x-4",children:[(0,l.jsx)("div",{className:"w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center",children:(0,l.jsx)(f.Z,{className:"w-8 h-8 text-gray-400"})}),(0,l.jsxs)("div",{className:"flex-1",children:[(0,l.jsx)("p",{className:"text-sm text-gray-600 mb-2",children:"What do you see in this image?"}),(0,l.jsx)("div",{className:"grid grid-cols-2 gap-2",children:e.options.map((e,r)=>(0,l.jsx)("button",{className:"px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left",children:e},r))})]})]})},r))})]}),(0,l.jsxs)("div",{className:"flex items-center justify-between",children:[(0,l.jsxs)("button",{onClick:()=>{L>0&&(S(e=>e-1),A(null),clearCanvas())},disabled:0===L,className:"btn-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center",children:[(0,l.jsx)(d.Z,{className:"w-4 h-4 mr-2"}),"Previous"]}),(0,l.jsx)("div",{className:"flex space-x-2",children:B&&(0,l.jsxs)("button",{onClick:handleTestComplete,className:"btn-primary flex items-center",children:[(0,l.jsx)(g.Z,{className:"w-4 h-4 mr-2"}),"Complete Test"]})}),(0,l.jsxs)("button",{onClick:()=>{L<V.length-1?(S(e=>e+1),A(null),clearCanvas()):r.push("/tests/results")},className:"btn-primary flex items-center",children:[L===V.length-1?"View Results":"Next",(0,l.jsx)(k.Z,{className:"w-4 h-4 ml-2"})]})]})]})]}),(0,l.jsx)("div",{className:"mt-8 card bg-blue-50 border-blue-200",children:(0,l.jsxs)("div",{className:"flex items-start",children:[(0,l.jsx)(_.Z,{className:"w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0"}),(0,l.jsxs)("div",{children:[(0,l.jsx)("h3",{className:"font-semibold text-blue-900 mb-2",children:"Important Notes"}),(0,l.jsxs)("ul",{className:"text-sm text-blue-800 space-y-1",children:[(0,l.jsx)("li",{children:"• Take your time and do your best on each test"}),(0,l.jsx)("li",{children:"• There are no right or wrong answers - we're assessing your cognitive patterns"}),(0,l.jsx)("li",{children:"• If you need to take a break, you can pause and resume later"}),(0,l.jsx)("li",{children:"• Your results will be analyzed by our AI system for insights"})]})]})]})})]})]})}},622:function(e,r,n){"use strict";/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l=n(2265),c=Symbol.for("react.element"),d=Symbol.for("react.fragment"),h=Object.prototype.hasOwnProperty,f=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,x={key:!0,ref:!0,__self:!0,__source:!0};function q(e,r,n){var l,d={},g=null,y=null;for(l in void 0!==n&&(g=""+n),void 0!==r.key&&(g=""+r.key),void 0!==r.ref&&(y=r.ref),r)h.call(r,l)&&!x.hasOwnProperty(l)&&(d[l]=r[l]);if(e&&e.defaultProps)for(l in r=e.defaultProps)void 0===d[l]&&(d[l]=r[l]);return{$$typeof:c,type:e,key:g,ref:y,props:d,_owner:f.current}}r.Fragment=d,r.jsx=q,r.jsxs=q},7437:function(e,r,n){"use strict";e.exports=n(622)},4033:function(e,r,n){e.exports=n(94)},5925:function(e,r,n){"use strict";let l,c;n.r(r),n.d(r,{CheckmarkIcon:function(){return B},ErrorIcon:function(){return A},LoaderIcon:function(){return F},ToastBar:function(){return es},ToastIcon:function(){return M},Toaster:function(){return Ie},default:function(){return ea},resolveValue:function(){return T},toast:function(){return dist_n},useToaster:function(){return D},useToasterStore:function(){return I}});var d=n(2265);let h={data:""},t=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||h,f=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,x=/\/\*[^]*?\*\/|  +/g,g=/\n+/g,o=(e,r)=>{let n="",l="",c="";for(let d in e){let h=e[d];"@"==d[0]?"i"==d[1]?n=d+" "+h+";":l+="f"==d[1]?o(h,d):d+"{"+o(h,"k"==d[1]?"":r)+"}":"object"==typeof h?l+=o(h,r?r.replace(/([^,])+/g,e=>d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,r=>/&/.test(r)?r.replace(/&/g,e):e?e+" "+r:r)):d):null!=h&&(d=/^--/.test(d)?d:d.replace(/[A-Z]/g,"-$&").toLowerCase(),c+=o.p?o.p(d,h):d+":"+h+";")}return n+(r&&c?r+"{"+c+"}":c)+l},y={},s=e=>{if("object"==typeof e){let r="";for(let n in e)r+=n+s(e[n]);return r}return e},i=(e,r,n,l,c)=>{var d;let h=s(e),b=y[h]||(y[h]=(e=>{let r=0,n=11;for(;r<e.length;)n=101*n+e.charCodeAt(r++)>>>0;return"go"+n})(h));if(!y[b]){let r=h!==e?e:(e=>{let r,n,l=[{}];for(;r=f.exec(e.replace(x,""));)r[4]?l.shift():r[3]?(n=r[3].replace(g," ").trim(),l.unshift(l[0][n]=l[0][n]||{})):l[0][r[1]]=r[2].replace(g," ").trim();return l[0]})(e);y[b]=o(c?{["@keyframes "+b]:r}:r,n?"":"."+b)}let w=n&&y.g?y.g:null;return n&&(y.g=y[b]),d=y[b],w?r.data=r.data.replace(w,d):-1===r.data.indexOf(d)&&(r.data=l?d+r.data:r.data+d),b},p=(e,r,n)=>e.reduce((e,l,c)=>{let d=r[c];if(d&&d.call){let e=d(n),r=e&&e.props&&e.props.className||/^go/.test(e)&&e;d=r?"."+r:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==d?"":d)},"");function u(e){let r=this||{},n=e.call?e(r.p):e;return i(n.unshift?n.raw?p(n,[].slice.call(arguments,1),r.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(r.p):n),{}):n,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let b,w,N,k=u.bind({k:1});function m(e,r,n,l){o.p=r,b=e,w=n,N=l}function j(e,r){let n=this||{};return function(){let l=arguments;function a(c,d){let h=Object.assign({},c),f=h.className||a.className;n.p=Object.assign({theme:w&&w()},h),n.o=/ *go\d+/.test(f),h.className=u.apply(n,l)+(f?" "+f:""),r&&(h.ref=d);let x=e;return e[0]&&(x=h.as||e,delete h.as),N&&x[0]&&N(h),b(x,h)}return r?r(a):a}}var W=e=>"function"==typeof e,T=(e,r)=>W(e)?e(r):e,_=(l=0,()=>(++l).toString()),dist_b=()=>{if(void 0===c&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");c=!e||e.matches}return c},C=new Map,$=e=>{if(C.has(e))return;let r=setTimeout(()=>{C.delete(e),dist_u({type:4,toastId:e})},1e3);C.set(e,r)},J=e=>{let r=C.get(e);r&&clearTimeout(r)},v=(e,r)=>{switch(r.type){case 0:return{...e,toasts:[r.toast,...e.toasts].slice(0,20)};case 1:return r.toast.id&&J(r.toast.id),{...e,toasts:e.toasts.map(e=>e.id===r.toast.id?{...e,...r.toast}:e)};case 2:let{toast:n}=r;return e.toasts.find(e=>e.id===n.id)?v(e,{type:1,toast:n}):v(e,{type:0,toast:n});case 3:let{toastId:l}=r;return l?$(l):e.toasts.forEach(e=>{$(e.id)}),{...e,toasts:e.toasts.map(e=>e.id===l||void 0===l?{...e,visible:!1}:e)};case 4:return void 0===r.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==r.toastId)};case 5:return{...e,pausedAt:r.time};case 6:let c=r.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+c}))}}},E=[],L={toasts:[],pausedAt:void 0},dist_u=e=>{L=v(L,e),E.forEach(e=>{e(L)})},S={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[r,n]=(0,d.useState)(L);(0,d.useEffect)(()=>(E.push(n),()=>{let e=E.indexOf(n);e>-1&&E.splice(e,1)}),[r]);let l=r.toasts.map(r=>{var n,l;return{...e,...e[r.type],...r,duration:r.duration||(null==(n=e[r.type])?void 0:n.duration)||(null==e?void 0:e.duration)||S[r.type],style:{...e.style,...null==(l=e[r.type])?void 0:l.style,...r.style}}});return{...r,toasts:l}},G=(e,r="blank",n)=>({createdAt:Date.now(),visible:!0,type:r,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(null==n?void 0:n.id)||_()}),dist_h=e=>(r,n)=>{let l=G(r,e,n);return dist_u({type:2,toast:l}),l.id},dist_n=(e,r)=>dist_h("blank")(e,r);dist_n.error=dist_h("error"),dist_n.success=dist_h("success"),dist_n.loading=dist_h("loading"),dist_n.custom=dist_h("custom"),dist_n.dismiss=e=>{dist_u({type:3,toastId:e})},dist_n.remove=e=>dist_u({type:4,toastId:e}),dist_n.promise=(e,r,n)=>{let l=dist_n.loading(r.loading,{...n,...null==n?void 0:n.loading});return e.then(e=>(dist_n.success(T(r.success,e),{id:l,...n,...null==n?void 0:n.success}),e)).catch(e=>{dist_n.error(T(r.error,e),{id:l,...n,...null==n?void 0:n.error})}),e};var Z=(e,r)=>{dist_u({type:1,toast:{id:e,height:r}})},ee=()=>{dist_u({type:5,time:Date.now()})},D=e=>{let{toasts:r,pausedAt:n}=I(e);(0,d.useEffect)(()=>{if(n)return;let e=Date.now(),l=r.map(r=>{if(r.duration===1/0)return;let n=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(n<0){r.visible&&dist_n.dismiss(r.id);return}return setTimeout(()=>dist_n.dismiss(r.id),n)});return()=>{l.forEach(e=>e&&clearTimeout(e))}},[r,n]);let l=(0,d.useCallback)(()=>{n&&dist_u({type:6,time:Date.now()})},[n]),c=(0,d.useCallback)((e,n)=>{let{reverseOrder:l=!1,gutter:c=8,defaultPosition:d}=n||{},h=r.filter(r=>(r.position||d)===(e.position||d)&&r.height),f=h.findIndex(r=>r.id===e.id),x=h.filter((e,r)=>r<f&&e.visible).length;return h.filter(e=>e.visible).slice(...l?[x+1]:[0,x]).reduce((e,r)=>e+(r.height||0)+c,0)},[r]);return{toasts:r,handlers:{updateHeight:Z,startPause:ee,endPause:l,calculateOffset:c}}},O=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,R=k`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,P=k`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,A=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${O} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${R} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${P} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,z=k`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,F=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${z} 1s linear infinite;
`,U=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,H=k`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,B=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${U} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${H} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Y=j("div")`
  position: absolute;
`,V=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,X=k`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,K=j("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${X} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:r,type:n,iconTheme:l}=e;return void 0!==r?"string"==typeof r?d.createElement(K,null,r):r:"blank"===n?null:d.createElement(V,null,d.createElement(F,{...l}),"loading"!==n&&d.createElement(Y,null,"error"===n?d.createElement(A,{...l}):d.createElement(B,{...l})))},ye=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ge=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,Q=j("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,et=j("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Ae=(e,r)=>{let n=e.includes("top")?1:-1,[l,c]=dist_b()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ye(n),ge(n)];return{animation:r?`${k(l)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},es=d.memo(({toast:e,position:r,style:n,children:l})=>{let c=e.height?Ae(e.position||r||"top-center",e.visible):{opacity:0},h=d.createElement(M,{toast:e}),f=d.createElement(et,{...e.ariaProps},T(e.message,e));return d.createElement(Q,{className:e.className,style:{...c,...n,...e.style}},"function"==typeof l?l({icon:h,message:f}):d.createElement(d.Fragment,null,h,f))});m(d.createElement);var Ee=({id:e,className:r,style:n,onHeightUpdate:l,children:c})=>{let h=d.useCallback(r=>{if(r){let i=()=>{l(e,r.getBoundingClientRect().height)};i(),new MutationObserver(i).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,l]);return d.createElement("div",{ref:h,className:r,style:n},c)},Re=(e,r)=>{let n=e.includes("top"),l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:dist_b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...n?{top:0}:{bottom:0},...l}},er=u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ie=({reverseOrder:e,position:r="top-center",toastOptions:n,gutter:l,children:c,containerStyle:h,containerClassName:f})=>{let{toasts:x,handlers:g}=D(n);return d.createElement("div",{style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...h},className:f,onMouseEnter:g.startPause,onMouseLeave:g.endPause},x.map(n=>{let h=n.position||r,f=Re(h,g.calculateOffset(n,{reverseOrder:e,gutter:l,defaultPosition:r}));return d.createElement(Ee,{id:n.id,key:n.id,onHeightUpdate:g.updateHeight,className:n.visible?er:"",style:f},"custom"===n.type?T(n.message,n):c?c(n):d.createElement(es,{toast:n,position:h}))}))},ea=dist_n}},function(e){e.O(0,[971,472,744],function(){return e(e.s=5427)}),_N_E=e.O()}]);