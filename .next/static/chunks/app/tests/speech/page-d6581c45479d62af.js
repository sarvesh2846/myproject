(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[88],{3067:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},8291:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},3008:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]])},7803:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("MicOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2",key:"80xlxr"}],["path",{d:"M5 10v2a7 7 0 0 0 12 5",key:"p2k8kg"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]])},4043:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Mic",[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]])},1243:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Volume2",[["polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5",key:"16drj5"}],["path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07",key:"ltjumu"}],["path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14",key:"1kegas"}]])},7649:function(e,r,n){Promise.resolve().then(n.bind(n,1280))},9560:function(e,r,n){"use strict";n.r(r),n.d(r,{AuthProvider:function(){return AuthProvider},useAuth:function(){return useAuth}});var l=n(7437),c=n(2265),d=n(1490);let h=(0,c.createContext)(void 0);function AuthProvider(e){let{children:r}=e,[n,f]=(0,c.useState)(null),[x,g]=(0,c.useState)(!0);(0,c.useEffect)(()=>{let e=d.Z.get("auth-token"),r=d.Z.get("user-data");if(e&&r)try{f(JSON.parse(r))}catch(e){console.error("Error parsing user data:",e),d.Z.remove("auth-token"),d.Z.remove("user-data")}g(!1)},[]);let login=async(e,r,n)=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:"1",role:n,name:"John Doe",email:e,language:"en",verified:!0};return f(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Login error:",e),!1}},register=async e=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:Date.now().toString(),role:e.role,name:e.name,email:e.email,language:e.language||"en",verified:!1};return f(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Registration error:",e),!1}};return(0,l.jsx)(h.Provider,{value:{user:n,login,logout:()=>{f(null),d.Z.remove("auth-token"),d.Z.remove("user-data")},register,loading:x},children:r})}function useAuth(){let e=(0,c.useContext)(h);if(void 0===e)throw Error("useAuth must be used within an AuthProvider");return e}},1280:function(e,r,n){"use strict";n.r(r),n.d(r,{default:function(){return SpeechTestPage}});var l=n(7437),c=n(2265),d=n(9560),h=n(4043),f=n(3008),x=n(3067),g=n(7803),y=n(1243),b=n(8291),w=n(1396),N=n.n(w),k=n(5925);function SpeechTestPage(){let{user:e}=(0,d.useAuth)(),[r,n]=(0,c.useState)(0),[w,_]=(0,c.useState)(!1),[S,C]=(0,c.useState)(!1),[E,R]=(0,c.useState)({}),[A,P]=(0,c.useState)(null),[L,O]=(0,c.useState)(null),[z,U]=(0,c.useState)([]),[F,B]=(0,c.useState)(!1),H=[{id:"reading",title:"Reading Task",description:"Please read the following passage clearly and at your normal pace.",timeLimit:60,text:"The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for typing practice.",instruction:"Read the text below aloud into your microphone."},{id:"picture_description",title:"Picture Description",description:"Look at the image below and describe what you see in detail.",timeLimit:90,image:"/images/scene.jpg",instruction:"Describe everything you see in the picture in as much detail as possible."},{id:"storytelling",title:"Storytelling Task",description:"Tell me about a memorable event from your childhood or a recent vacation.",timeLimit:120,instruction:"Share a story about a memorable experience. Speak naturally and include details about what happened, when it occurred, and how you felt."},{id:"word_fluency",title:"Word Fluency Test",description:"Name as many animals as you can in one minute.",timeLimit:60,instruction:"Name as many different animals as you can think of. Don't worry about repeating yourself, just keep going."}],[q,V]=(0,c.useState)(H[0]),[Y,K]=(0,c.useState)(0),[Q,X]=(0,c.useState)({}),et=(0,c.useRef)(null);(0,c.useEffect)(()=>{let e;return w&&Y>0&&(e=setInterval(()=>{K(e=>e<=1?(handleTimeUp(),0):e-1)},1e3)),()=>clearInterval(e)},[w,Y]);let startTest=async()=>{try{let e=await navigator.mediaDevices.getUserMedia({audio:!0}),r=new MediaRecorder(e);O(r),r.ondataavailable=e=>{U(r=>[...r,e.data])},r.onstop=()=>{let e=new Blob(z,{type:"audio/wav"});P(e),R(r=>({...r,[q.id]:e}))},_(!0),K(q.timeLimit),B(!0),k.default.success("Test started! Microphone access granted.")}catch(e){k.default.error("Microphone access denied. Please allow microphone access to continue.")}},stopRecording=()=>{L&&"recording"===L.state&&(L.stop(),C(!1),k.default.success("Recording stopped"))},handleTimeUp=()=>{S&&stopRecording(),k.default.error("Time's up! Moving to next test."),handleNext()},handleNext=()=>{X(e=>({...e,[q.id]:{recording:E[q.id],timeSpent:q.timeLimit-Y,completed:!0}})),r<H.length-1?(n(e=>e+1),V(H[r+1]),K(H[r+1].timeLimit),P(null)):handleTestComplete()},handleTestComplete=()=>{_(!1),k.default.success("Speech test completed! Processing results..."),setTimeout(()=>{window.location.href="/tests/results"},2e3)};return w?(0,l.jsx)("div",{className:"min-h-screen bg-bg",children:(0,l.jsxs)("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[(0,l.jsxs)("div",{className:"card mb-6",children:[(0,l.jsxs)("div",{className:"flex items-center justify-between mb-4",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("h1",{className:"text-2xl font-bold text-dark",children:q.title}),(0,l.jsx)("p",{className:"text-gray-600",children:q.description})]}),(0,l.jsxs)("div",{className:"text-right",children:[(0,l.jsx)("div",{className:"text-2xl font-bold text-accent",children:"".concat(Math.floor(Y/60),":").concat((Y%60).toString().padStart(2,"0"))}),(0,l.jsx)("div",{className:"text-sm text-gray-600",children:"Time Remaining"})]})]}),(0,l.jsx)("div",{className:"w-full bg-gray-200 rounded-full h-2",children:(0,l.jsx)("div",{className:"bg-accent h-2 rounded-full transition-all duration-1000",style:{width:"".concat((q.timeLimit-Y)/q.timeLimit*100,"%")}})}),(0,l.jsxs)("div",{className:"flex justify-between mt-2 text-sm text-gray-600",children:[(0,l.jsxs)("span",{children:["Step ",r+1," of ",H.length]}),(0,l.jsxs)("span",{children:[Math.round((q.timeLimit-Y)/q.timeLimit*100),"% Complete"]})]})]}),(0,l.jsxs)("div",{className:"card",children:[(0,l.jsxs)("div",{className:"space-y-6",children:[(0,l.jsxs)("div",{className:"p-4 bg-accent/10 rounded-lg",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-2",children:"Instructions:"}),(0,l.jsx)("p",{className:"text-gray-700",children:q.instruction})]}),q.text&&(0,l.jsxs)("div",{className:"p-6 bg-soft/20 rounded-lg",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-3",children:"Text to Read:"}),(0,l.jsxs)("div",{className:"text-lg text-gray-700 leading-relaxed",children:['"',q.text,'"']})]}),q.image&&(0,l.jsxs)("div",{className:"p-6 bg-soft/20 rounded-lg",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-3",children:"Picture to Describe:"}),(0,l.jsx)("div",{className:"w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center",children:(0,l.jsx)("span",{className:"text-gray-500",children:"Image placeholder"})})]}),(0,l.jsxs)("div",{className:"p-6 bg-soft/20 rounded-lg",children:[(0,l.jsx)("h3",{className:"font-semibold text-dark mb-4",children:"Recording Controls:"}),(0,l.jsxs)("div",{className:"flex items-center justify-center space-x-4",children:[(0,l.jsxs)("button",{onClick:()=>{L&&"inactive"===L.state&&(U([]),L.start(),C(!0),k.default.success("Recording started"))},disabled:S,className:"flex items-center px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",children:[(0,l.jsx)(h.Z,{className:"w-5 h-5 mr-2"}),"Start Recording"]}),(0,l.jsxs)("button",{onClick:stopRecording,disabled:!S,className:"flex items-center px-6 py-3 bg-danger text-white rounded-lg hover:bg-danger/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",children:[(0,l.jsx)(g.Z,{className:"w-5 h-5 mr-2"}),"Stop Recording"]}),A&&(0,l.jsxs)("button",{onClick:()=>{if(A&&et.current){let e=URL.createObjectURL(A);et.current.src=e,et.current.play()}},className:"flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors",children:[(0,l.jsx)(y.Z,{className:"w-5 h-5 mr-2"}),"Play Recording"]})]}),S&&(0,l.jsx)("div",{className:"mt-4 text-center",children:(0,l.jsxs)("div",{className:"flex items-center justify-center text-danger",children:[(0,l.jsx)("div",{className:"w-3 h-3 bg-danger rounded-full mr-2 animate-pulse"}),"Recording in progress..."]})})]}),(0,l.jsx)("audio",{ref:et,controls:!0,className:"w-full"})]}),(0,l.jsxs)("div",{className:"flex justify-between mt-8 pt-6 border-t border-gray-200",children:[(0,l.jsxs)("button",{onClick:()=>{r>0&&(n(e=>e-1),V(H[r-1]),K(H[r-1].timeLimit),P(E[H[r-1].id]||null))},disabled:0===r,className:"btn-secondary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed",children:[(0,l.jsx)(x.Z,{className:"w-5 h-5 mr-2"}),"Previous"]}),(0,l.jsxs)("div",{className:"flex space-x-3",children:[F&&(0,l.jsx)("button",{onClick:()=>{(0,k.default)("Skipping this test. You can return to it later.",{icon:"⚠️"}),handleNext()},className:"border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors",children:"Skip Test"}),(0,l.jsxs)("button",{onClick:handleNext,className:"btn-primary px-6 py-3",children:[r===H.length-1?"Complete Test":"Next",(0,l.jsx)(b.Z,{className:"w-5 h-5 ml-2"})]})]})]})]})]})}):(0,l.jsx)("div",{className:"min-h-screen bg-bg",children:(0,l.jsxs)("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[(0,l.jsxs)("div",{className:"text-center mb-8",children:[(0,l.jsx)("div",{className:"w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4",children:(0,l.jsx)(h.Z,{className:"w-8 h-8 text-accent"})}),(0,l.jsx)("h1",{className:"text-3xl font-bold text-dark mb-4",children:"Speech Analysis Test"}),(0,l.jsx)("p",{className:"text-lg text-gray-600 max-w-2xl mx-auto",children:"This test analyzes your speech patterns, fluency, and language complexity to assess cognitive function. You'll need a microphone for this test."})]}),(0,l.jsxs)("div",{className:"card mb-8",children:[(0,l.jsx)("h2",{className:"text-xl font-semibold text-dark mb-4",children:"Test Overview"}),(0,l.jsx)("div",{className:"space-y-3",children:H.map((e,r)=>(0,l.jsxs)("div",{className:"flex items-center p-3 bg-soft/20 rounded-lg",children:[(0,l.jsx)("div",{className:"w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mr-4",children:(0,l.jsx)("span",{className:"text-sm font-semibold text-accent",children:r+1})}),(0,l.jsxs)("div",{children:[(0,l.jsx)("div",{className:"font-medium text-dark",children:e.title}),(0,l.jsx)("div",{className:"text-sm text-gray-600",children:e.description})]}),(0,l.jsxs)("div",{className:"ml-auto text-sm text-gray-500",children:[Math.floor(e.timeLimit/60)," min"]})]},e.id))})]}),(0,l.jsxs)("div",{className:"card mb-8",children:[(0,l.jsx)("h3",{className:"text-lg font-semibold text-dark mb-4",children:"Important Notes"}),(0,l.jsxs)("ul",{className:"space-y-2 text-gray-600",children:[(0,l.jsxs)("li",{className:"flex items-start",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 text-accent mr-2 mt-0.5"}),(0,l.jsx)("span",{children:"Ensure you have a working microphone"})]}),(0,l.jsxs)("li",{className:"flex items-start",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 text-accent mr-2 mt-0.5"}),(0,l.jsx)("span",{children:"Find a quiet environment to minimize background noise"})]}),(0,l.jsxs)("li",{className:"flex items-start",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 text-accent mr-2 mt-0.5"}),(0,l.jsx)("span",{children:"Speak clearly and at your normal pace"})]}),(0,l.jsxs)("li",{className:"flex items-start",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 text-accent mr-2 mt-0.5"}),(0,l.jsx)("span",{children:"Don't worry about perfect pronunciation - speak naturally"})]})]})]}),(0,l.jsxs)("div",{className:"flex justify-center space-x-4",children:[(0,l.jsxs)(N(),{href:"/dashboard/patient",className:"btn-secondary px-6 py-3",children:[(0,l.jsx)(x.Z,{className:"w-5 h-5 mr-2"}),"Back to Dashboard"]}),(0,l.jsxs)("button",{onClick:startTest,className:"btn-primary px-6 py-3",children:[(0,l.jsx)(h.Z,{className:"w-5 h-5 mr-2"}),"Start Speech Test"]})]})]})})}},1490:function(e,r,n){"use strict";/*! js-cookie v3.0.5 | MIT */function assign(e){for(var r=1;r<arguments.length;r++){var n=arguments[r];for(var l in n)e[l]=n[l]}return e}function init(e,r){function set(n,l,c){if("undefined"!=typeof document){"number"==typeof(c=assign({},r,c)).expires&&(c.expires=new Date(Date.now()+864e5*c.expires)),c.expires&&(c.expires=c.expires.toUTCString()),n=encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var d="";for(var h in c)c[h]&&(d+="; "+h,!0!==c[h]&&(d+="="+c[h].split(";")[0]));return document.cookie=n+"="+e.write(l,n)+d}}return Object.create({set,get:function(r){if("undefined"!=typeof document&&(!arguments.length||r)){for(var n=document.cookie?document.cookie.split("; "):[],l={},c=0;c<n.length;c++){var d=n[c].split("="),h=d.slice(1).join("=");try{var f=decodeURIComponent(d[0]);if(l[f]=e.read(h,f),r===f)break}catch(e){}}return r?l[r]:l}},remove:function(e,r){set(e,"",assign({},r,{expires:-1}))},withAttributes:function(e){return init(this.converter,assign({},this.attributes,e))},withConverter:function(e){return init(assign({},this.converter,e),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(e)}})}n.d(r,{Z:function(){return l}});var l=init({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})},5925:function(e,r,n){"use strict";let l,c;n.r(r),n.d(r,{CheckmarkIcon:function(){return H},ErrorIcon:function(){return O},LoaderIcon:function(){return U},ToastBar:function(){return et},ToastIcon:function(){return M},Toaster:function(){return Ie},default:function(){return ea},resolveValue:function(){return T},toast:function(){return dist_n},useToaster:function(){return D},useToasterStore:function(){return I}});var d=n(2265);let h={data:""},t=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||h,f=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,x=/\/\*[^]*?\*\/|  +/g,g=/\n+/g,o=(e,r)=>{let n="",l="",c="";for(let d in e){let h=e[d];"@"==d[0]?"i"==d[1]?n=d+" "+h+";":l+="f"==d[1]?o(h,d):d+"{"+o(h,"k"==d[1]?"":r)+"}":"object"==typeof h?l+=o(h,r?r.replace(/([^,])+/g,e=>d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,r=>/&/.test(r)?r.replace(/&/g,e):e?e+" "+r:r)):d):null!=h&&(d=/^--/.test(d)?d:d.replace(/[A-Z]/g,"-$&").toLowerCase(),c+=o.p?o.p(d,h):d+":"+h+";")}return n+(r&&c?r+"{"+c+"}":c)+l},y={},s=e=>{if("object"==typeof e){let r="";for(let n in e)r+=n+s(e[n]);return r}return e},i=(e,r,n,l,c)=>{var d;let h=s(e),b=y[h]||(y[h]=(e=>{let r=0,n=11;for(;r<e.length;)n=101*n+e.charCodeAt(r++)>>>0;return"go"+n})(h));if(!y[b]){let r=h!==e?e:(e=>{let r,n,l=[{}];for(;r=f.exec(e.replace(x,""));)r[4]?l.shift():r[3]?(n=r[3].replace(g," ").trim(),l.unshift(l[0][n]=l[0][n]||{})):l[0][r[1]]=r[2].replace(g," ").trim();return l[0]})(e);y[b]=o(c?{["@keyframes "+b]:r}:r,n?"":"."+b)}let w=n&&y.g?y.g:null;return n&&(y.g=y[b]),d=y[b],w?r.data=r.data.replace(w,d):-1===r.data.indexOf(d)&&(r.data=l?d+r.data:r.data+d),b},p=(e,r,n)=>e.reduce((e,l,c)=>{let d=r[c];if(d&&d.call){let e=d(n),r=e&&e.props&&e.props.className||/^go/.test(e)&&e;d=r?"."+r:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==d?"":d)},"");function u(e){let r=this||{},n=e.call?e(r.p):e;return i(n.unshift?n.raw?p(n,[].slice.call(arguments,1),r.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(r.p):n),{}):n,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let b,w,N,k=u.bind({k:1});function m(e,r,n,l){o.p=r,b=e,w=n,N=l}function j(e,r){let n=this||{};return function(){let l=arguments;function a(c,d){let h=Object.assign({},c),f=h.className||a.className;n.p=Object.assign({theme:w&&w()},h),n.o=/ *go\d+/.test(f),h.className=u.apply(n,l)+(f?" "+f:""),r&&(h.ref=d);let x=e;return e[0]&&(x=h.as||e,delete h.as),N&&x[0]&&N(h),b(x,h)}return r?r(a):a}}var W=e=>"function"==typeof e,T=(e,r)=>W(e)?e(r):e,_=(l=0,()=>(++l).toString()),dist_b=()=>{if(void 0===c&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");c=!e||e.matches}return c},S=new Map,$=e=>{if(S.has(e))return;let r=setTimeout(()=>{S.delete(e),dist_u({type:4,toastId:e})},1e3);S.set(e,r)},J=e=>{let r=S.get(e);r&&clearTimeout(r)},v=(e,r)=>{switch(r.type){case 0:return{...e,toasts:[r.toast,...e.toasts].slice(0,20)};case 1:return r.toast.id&&J(r.toast.id),{...e,toasts:e.toasts.map(e=>e.id===r.toast.id?{...e,...r.toast}:e)};case 2:let{toast:n}=r;return e.toasts.find(e=>e.id===n.id)?v(e,{type:1,toast:n}):v(e,{type:0,toast:n});case 3:let{toastId:l}=r;return l?$(l):e.toasts.forEach(e=>{$(e.id)}),{...e,toasts:e.toasts.map(e=>e.id===l||void 0===l?{...e,visible:!1}:e)};case 4:return void 0===r.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==r.toastId)};case 5:return{...e,pausedAt:r.time};case 6:let c=r.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+c}))}}},C=[],E={toasts:[],pausedAt:void 0},dist_u=e=>{E=v(E,e),C.forEach(e=>{e(E)})},R={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[r,n]=(0,d.useState)(E);(0,d.useEffect)(()=>(C.push(n),()=>{let e=C.indexOf(n);e>-1&&C.splice(e,1)}),[r]);let l=r.toasts.map(r=>{var n,l;return{...e,...e[r.type],...r,duration:r.duration||(null==(n=e[r.type])?void 0:n.duration)||(null==e?void 0:e.duration)||R[r.type],style:{...e.style,...null==(l=e[r.type])?void 0:l.style,...r.style}}});return{...r,toasts:l}},G=(e,r="blank",n)=>({createdAt:Date.now(),visible:!0,type:r,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(null==n?void 0:n.id)||_()}),dist_h=e=>(r,n)=>{let l=G(r,e,n);return dist_u({type:2,toast:l}),l.id},dist_n=(e,r)=>dist_h("blank")(e,r);dist_n.error=dist_h("error"),dist_n.success=dist_h("success"),dist_n.loading=dist_h("loading"),dist_n.custom=dist_h("custom"),dist_n.dismiss=e=>{dist_u({type:3,toastId:e})},dist_n.remove=e=>dist_u({type:4,toastId:e}),dist_n.promise=(e,r,n)=>{let l=dist_n.loading(r.loading,{...n,...null==n?void 0:n.loading});return e.then(e=>(dist_n.success(T(r.success,e),{id:l,...n,...null==n?void 0:n.success}),e)).catch(e=>{dist_n.error(T(r.error,e),{id:l,...n,...null==n?void 0:n.error})}),e};var Z=(e,r)=>{dist_u({type:1,toast:{id:e,height:r}})},ee=()=>{dist_u({type:5,time:Date.now()})},D=e=>{let{toasts:r,pausedAt:n}=I(e);(0,d.useEffect)(()=>{if(n)return;let e=Date.now(),l=r.map(r=>{if(r.duration===1/0)return;let n=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(n<0){r.visible&&dist_n.dismiss(r.id);return}return setTimeout(()=>dist_n.dismiss(r.id),n)});return()=>{l.forEach(e=>e&&clearTimeout(e))}},[r,n]);let l=(0,d.useCallback)(()=>{n&&dist_u({type:6,time:Date.now()})},[n]),c=(0,d.useCallback)((e,n)=>{let{reverseOrder:l=!1,gutter:c=8,defaultPosition:d}=n||{},h=r.filter(r=>(r.position||d)===(e.position||d)&&r.height),f=h.findIndex(r=>r.id===e.id),x=h.filter((e,r)=>r<f&&e.visible).length;return h.filter(e=>e.visible).slice(...l?[x+1]:[0,x]).reduce((e,r)=>e+(r.height||0)+c,0)},[r]);return{toasts:r,handlers:{updateHeight:Z,startPause:ee,endPause:l,calculateOffset:c}}},A=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,P=k`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,L=k`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,O=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${A} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${P} 0.15s ease-out forwards;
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
    animation: ${L} 0.15s ease-out forwards;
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
`,U=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${z} 1s linear infinite;
`,F=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,B=k`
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
}`,H=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${F} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${B} 0.2s ease-out forwards;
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
`,q=j("div")`
  position: absolute;
`,V=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Y=k`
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
  animation: ${Y} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:r,type:n,iconTheme:l}=e;return void 0!==r?"string"==typeof r?d.createElement(K,null,r):r:"blank"===n?null:d.createElement(V,null,d.createElement(U,{...l}),"loading"!==n&&d.createElement(q,null,"error"===n?d.createElement(O,{...l}):d.createElement(H,{...l})))},ye=e=>`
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
`,X=j("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Ae=(e,r)=>{let n=e.includes("top")?1:-1,[l,c]=dist_b()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ye(n),ge(n)];return{animation:r?`${k(l)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},et=d.memo(({toast:e,position:r,style:n,children:l})=>{let c=e.height?Ae(e.position||r||"top-center",e.visible):{opacity:0},h=d.createElement(M,{toast:e}),f=d.createElement(X,{...e.ariaProps},T(e.message,e));return d.createElement(Q,{className:e.className,style:{...c,...n,...e.style}},"function"==typeof l?l({icon:h,message:f}):d.createElement(d.Fragment,null,h,f))});m(d.createElement);var Ee=({id:e,className:r,style:n,onHeightUpdate:l,children:c})=>{let h=d.useCallback(r=>{if(r){let i=()=>{l(e,r.getBoundingClientRect().height)};i(),new MutationObserver(i).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,l]);return d.createElement("div",{ref:h,className:r,style:n},c)},Re=(e,r)=>{let n=e.includes("top"),l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:dist_b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...n?{top:0}:{bottom:0},...l}},es=u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ie=({reverseOrder:e,position:r="top-center",toastOptions:n,gutter:l,children:c,containerStyle:h,containerClassName:f})=>{let{toasts:x,handlers:g}=D(n);return d.createElement("div",{style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...h},className:f,onMouseEnter:g.startPause,onMouseLeave:g.endPause},x.map(n=>{let h=n.position||r,f=Re(h,g.calculateOffset(n,{reverseOrder:e,gutter:l,defaultPosition:r}));return d.createElement(Ee,{id:n.id,key:n.id,onHeightUpdate:g.updateHeight,className:n.visible?es:"",style:f},"custom"===n.type?T(n.message,n):c?c(n):d.createElement(et,{toast:n,position:h}))}))},ea=dist_n}},function(e){e.O(0,[221,971,472,744],function(){return e(e.s=7649)}),_N_E=e.O()}]);