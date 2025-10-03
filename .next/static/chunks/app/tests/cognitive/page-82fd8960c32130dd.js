(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[310],{1981:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]])},3067:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},8291:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},272:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Brain",[["path",{d:"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z",key:"1mhkh5"}],["path",{d:"M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z",key:"1d6s00"}]])},3008:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]])},2369:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Zap",[["polygon",{points:"13 2 3 14 12 14 11 22 21 10 12 10 13 2",key:"45s27k"}]])},1952:function(e,r,n){Promise.resolve().then(n.bind(n,345))},9560:function(e,r,n){"use strict";n.r(r),n.d(r,{AuthProvider:function(){return AuthProvider},useAuth:function(){return useAuth}});var l=n(7437),c=n(2265),d=n(1490);let h=(0,c.createContext)(void 0);function AuthProvider(e){let{children:r}=e,[n,x]=(0,c.useState)(null),[f,g]=(0,c.useState)(!0);(0,c.useEffect)(()=>{let e=d.Z.get("auth-token"),r=d.Z.get("user-data");if(e&&r)try{x(JSON.parse(r))}catch(e){console.error("Error parsing user data:",e),d.Z.remove("auth-token"),d.Z.remove("user-data")}g(!1)},[]);let login=async(e,r,n)=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:"1",role:n,name:"John Doe",email:e,language:"en",verified:!0};return x(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Login error:",e),!1}},register=async e=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:Date.now().toString(),role:e.role,name:e.name,email:e.email,language:e.language||"en",verified:!1};return x(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Registration error:",e),!1}};return(0,l.jsx)(h.Provider,{value:{user:n,login,logout:()=>{x(null),d.Z.remove("auth-token"),d.Z.remove("user-data")},register,loading:f},children:r})}function useAuth(){let e=(0,c.useContext)(h);if(void 0===e)throw Error("useAuth must be used within an AuthProvider");return e}},345:function(e,r,n){"use strict";n.r(r),n.d(r,{default:function(){return CognitiveTestPage}});var l=n(7437),c=n(2265),d=n(9560),h=n(272),x=n(3008),f=n(3067),g=n(2369),y=n(1981),b=n(8291),w=n(1396),N=n.n(w),k=n(5925);function LoadingSpinner(e){let{size:r="md",text:n="Loading...",fullScreen:c=!1}=e,d={sm:"w-6 h-6",md:"w-8 h-8",lg:"w-12 h-12"};return(0,l.jsx)("div",{className:c?"fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50":"flex items-center justify-center p-8",children:(0,l.jsxs)("div",{className:"text-center",children:[(0,l.jsxs)("div",{className:"relative",children:[(0,l.jsx)(h.Z,{className:"".concat(d[r]," text-primary animate-pulse")}),(0,l.jsx)("div",{className:"absolute inset-0",children:(0,l.jsx)(h.Z,{className:"".concat(d[r]," text-accent animate-ping opacity-20")})})]}),n&&(0,l.jsx)("p",{className:"mt-4 text-gray-600 ".concat({sm:"text-sm",md:"text-base",lg:"text-lg"}[r]," animate-pulse"),children:n}),(0,l.jsxs)("div",{className:"mt-4 flex justify-center space-x-1",children:[(0,l.jsx)("div",{className:"w-2 h-2 bg-primary rounded-full animate-bounce"}),(0,l.jsx)("div",{className:"w-2 h-2 bg-accent rounded-full animate-bounce",style:{animationDelay:"0.1s"}}),(0,l.jsx)("div",{className:"w-2 h-2 bg-primary rounded-full animate-bounce",style:{animationDelay:"0.2s"}})]})]})})}function CognitiveTestPage(){var e;let{user:r}=(0,d.useAuth)(),[n,w]=(0,c.useState)(0),[_,C]=(0,c.useState)(!1),[S,A]=(0,c.useState)(0),[E,P]=(0,c.useState)({}),[q,L]=(0,c.useState)(!1),O=[{id:"orientation",title:"Orientation Questions",description:"Please answer the following questions about time and place.",timeLimit:60,questions:[{id:"date",question:"What is today's date?",type:"text",options:null},{id:"day",question:"What day of the week is it?",type:"select",options:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]},{id:"season",question:"What season is it?",type:"select",options:["Spring","Summer","Fall","Winter"]}]},{id:"memory",title:"Memory Test",description:"I will read you a list of words. Please repeat them back to me, then remember them for later.",timeLimit:120,words:["Apple","Table","Penny","House","Tree"],questions:[{id:"immediate_recall",question:"Please repeat the words I just read to you:",type:"text",instruction:"Type all the words you remember, separated by commas"}]},{id:"attention",title:"Attention Test",description:"I will say a series of numbers. Please repeat them back to me.",timeLimit:90,questions:[{id:"digit_span_forward",question:"Repeat these numbers: 3-7-1-9",type:"text",correct:"3-7-1-9"},{id:"digit_span_backward",question:"Now repeat these numbers backwards: 8-2-6-4",type:"text",correct:"4-6-2-8"}]},{id:"language",title:"Language Test",description:"Please complete the following language tasks.",timeLimit:120,questions:[{id:"naming",question:"What is this object called?",type:"image",image:"/images/clock.jpg",correct:"clock"},{id:"repetition",question:'Please repeat this sentence: "The quick brown fox jumps over the lazy dog."',type:"text",correct:"The quick brown fox jumps over the lazy dog."}]},{id:"visuospatial",title:"Visuospatial Test",description:"Please draw a clock showing 3:45.",timeLimit:180,questions:[{id:"clock_drawing",question:"Draw a clock with hands showing 3:45",type:"drawing",instruction:"Use the drawing tool below to create a clock"}]}],[z,R]=(0,c.useState)(O[0]),[F,U]=(0,c.useState)({}),[B,H]=(0,c.useState)(!1);(0,c.useEffect)(()=>{let e;return _&&S>0&&(e=setInterval(()=>{A(e=>e<=1?(handleTimeUp(),0):e-1)},1e3)),()=>clearInterval(e)},[_,S]);let startTest=async()=>{H(!0),await new Promise(e=>setTimeout(e,2e3)),C(!0),A(z.timeLimit),L(!0),H(!1),k.default.success("Test started! Good luck!")},handleTimeUp=()=>{k.default.error("Time's up! Moving to next question."),handleNext()},handleAnswer=(e,r)=>{P(n=>({...n,[e]:r}))},handleNext=()=>{U(e=>({...e,[z.id]:{answers:E,timeSpent:z.timeLimit-S,completed:!0}})),n<O.length-1?(w(e=>e+1),R(O[n+1]),P({}),A(O[n+1].timeLimit)):handleTestComplete()},handleSkip=()=>{(0,k.default)("Skipping this test. You can return to it later.",{icon:"⚠️"}),handleNext()},handleTestComplete=async()=>{C(!1),H(!0),k.default.success("Test completed! Processing results..."),await new Promise(e=>setTimeout(e,3e3)),H(!1),window.location.href="/tests/results"},renderQuestion=e=>{switch(e.type){case"text":return(0,l.jsxs)("div",{className:"space-y-4",children:[(0,l.jsx)("label",{className:"block text-sm font-medium text-dark",children:e.question}),(0,l.jsx)("input",{type:"text",value:E[e.id]||"",onChange:r=>handleAnswer(e.id,r.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Type your answer here..."})]});case"select":var r;return(0,l.jsxs)("div",{className:"space-y-4",children:[(0,l.jsx)("label",{className:"block text-sm font-medium text-dark",children:e.question}),(0,l.jsxs)("select",{value:E[e.id]||"",onChange:r=>handleAnswer(e.id,r.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",children:[(0,l.jsx)("option",{value:"",children:"Select an option"}),null===(r=e.options)||void 0===r?void 0:r.map(e=>(0,l.jsx)("option",{value:e,children:e},e))]})]});case"image":return(0,l.jsxs)("div",{className:"space-y-4",children:[(0,l.jsx)("label",{className:"block text-sm font-medium text-dark",children:e.question}),(0,l.jsx)("div",{className:"w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4",children:(0,l.jsx)("span",{className:"text-gray-500",children:"Image placeholder"})}),(0,l.jsx)("input",{type:"text",value:E[e.id]||"",onChange:r=>handleAnswer(e.id,r.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"What do you see in the image?"})]});case"drawing":return(0,l.jsxs)("div",{className:"space-y-4",children:[(0,l.jsx)("label",{className:"block text-sm font-medium text-dark",children:e.question}),(0,l.jsx)("div",{className:"w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center",children:(0,l.jsxs)("div",{className:"text-center",children:[(0,l.jsx)(h.Z,{className:"w-12 h-12 text-gray-400 mx-auto mb-2"}),(0,l.jsx)("p",{className:"text-gray-500",children:"Drawing canvas would be here"}),(0,l.jsx)("p",{className:"text-sm text-gray-400",children:"Use your mouse or touch to draw"})]})})]});default:return null}};return B?(0,l.jsx)(LoadingSpinner,{text:"Preparing your cognitive assessment...",fullScreen:!0}):_?(0,l.jsx)("div",{className:"min-h-screen bg-bg",children:(0,l.jsxs)("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[(0,l.jsxs)("div",{className:"card mb-6",children:[(0,l.jsxs)("div",{className:"flex items-center justify-between mb-4",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("h1",{className:"text-2xl font-bold text-dark",children:z.title}),(0,l.jsx)("p",{className:"text-gray-600",children:z.description})]}),(0,l.jsxs)("div",{className:"text-right",children:[(0,l.jsx)("div",{className:"text-2xl font-bold text-primary",children:"".concat(Math.floor(S/60),":").concat((S%60).toString().padStart(2,"0"))}),(0,l.jsx)("div",{className:"text-sm text-gray-600",children:"Time Remaining"})]})]}),(0,l.jsx)("div",{className:"w-full bg-gray-200 rounded-full h-2",children:(0,l.jsx)("div",{className:"bg-primary h-2 rounded-full transition-all duration-1000",style:{width:"".concat((z.timeLimit-S)/z.timeLimit*100,"%")}})}),(0,l.jsxs)("div",{className:"flex justify-between mt-2 text-sm text-gray-600",children:[(0,l.jsxs)("span",{children:["Step ",n+1," of ",O.length]}),(0,l.jsxs)("span",{children:[Math.round((z.timeLimit-S)/z.timeLimit*100),"% Complete"]})]})]}),(0,l.jsxs)("div",{className:"card",children:[(0,l.jsxs)("div",{className:"space-y-6",children:[null===(e=z.questions)||void 0===e?void 0:e.map((e,r)=>(0,l.jsxs)("div",{className:"p-6 bg-soft/20 rounded-lg",children:[(0,l.jsxs)("div",{className:"flex items-start justify-between mb-4",children:[(0,l.jsxs)("h3",{className:"text-lg font-semibold text-dark",children:["Question ",r+1]}),q&&(0,l.jsxs)("button",{onClick:handleSkip,className:"text-sm text-gray-500 hover:text-gray-700 flex items-center",children:[(0,l.jsx)(y.Z,{className:"w-4 h-4 mr-1"}),"Skip"]})]}),renderQuestion(e)]},e.id)),z.words&&(0,l.jsxs)("div",{className:"p-6 bg-accent/10 rounded-lg",children:[(0,l.jsx)("h3",{className:"text-lg font-semibold text-dark mb-4",children:"Words to Remember"}),(0,l.jsx)("div",{className:"flex flex-wrap gap-2",children:z.words.map((e,r)=>(0,l.jsx)("span",{className:"px-3 py-1 bg-white rounded-full text-dark font-medium",children:e},r))})]})]}),(0,l.jsxs)("div",{className:"flex justify-between mt-8 pt-6 border-t border-gray-200",children:[(0,l.jsxs)("button",{onClick:()=>{n>0&&(w(e=>e-1),R(O[n-1]),P({}),A(O[n-1].timeLimit))},disabled:0===n,className:"btn-secondary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 mr-2"}),"Previous"]}),(0,l.jsxs)("div",{className:"flex space-x-3",children:[q&&(0,l.jsx)("button",{onClick:handleSkip,className:"border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors",children:"Skip Question"}),(0,l.jsxs)("button",{onClick:handleNext,className:"btn-primary px-6 py-3",children:[n===O.length-1?"Complete Test":"Next",(0,l.jsx)(b.Z,{className:"w-5 h-5 ml-2"})]})]})]})]})]})}):(0,l.jsx)("div",{className:"min-h-screen bg-bg",children:(0,l.jsxs)("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[(0,l.jsxs)("div",{className:"text-center mb-8 animate-fade-in",children:[(0,l.jsx)("div",{className:"w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow",children:(0,l.jsx)(h.Z,{className:"w-8 h-8 text-primary"})}),(0,l.jsx)("h1",{className:"text-3xl font-bold text-dark mb-4 animate-slide-up",children:"Cognitive Assessment"}),(0,l.jsx)("p",{className:"text-lg text-gray-600 max-w-2xl mx-auto animate-slide-up",style:{animationDelay:"0.2s"},children:"This comprehensive cognitive test will assess your memory, attention, language, and visuospatial abilities. The test takes approximately 10-15 minutes."})]}),(0,l.jsxs)("div",{className:"card mb-8 animate-slide-up",style:{animationDelay:"0.4s"},children:[(0,l.jsx)("h2",{className:"text-xl font-semibold text-dark mb-4",children:"Test Overview"}),(0,l.jsx)("div",{className:"space-y-3",children:O.map((e,r)=>(0,l.jsxs)("div",{className:"flex items-center p-3 bg-soft/20 rounded-lg hover:bg-soft/30 transition-colors group animate-fade-in",style:{animationDelay:"".concat(.6+.1*r,"s")},children:[(0,l.jsx)("div",{className:"w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors",children:(0,l.jsx)("span",{className:"text-sm font-semibold text-primary",children:r+1})}),(0,l.jsxs)("div",{children:[(0,l.jsx)("div",{className:"font-medium text-dark group-hover:text-primary transition-colors",children:e.title}),(0,l.jsx)("div",{className:"text-sm text-gray-600",children:e.description})]}),(0,l.jsxs)("div",{className:"ml-auto text-sm text-gray-500 group-hover:text-primary transition-colors",children:[Math.floor(e.timeLimit/60)," min"]})]},e.id))})]}),(0,l.jsxs)("div",{className:"card mb-8 animate-slide-up",style:{animationDelay:"1s"},children:[(0,l.jsx)("h3",{className:"text-lg font-semibold text-dark mb-4",children:"Important Notes"}),(0,l.jsx)("ul",{className:"space-y-2 text-gray-600",children:["Find a quiet environment with minimal distractions","Ensure you have a stable internet connection","Take your time and answer honestly","You can skip questions if needed, but this may affect accuracy"].map((e,r)=>(0,l.jsxs)("li",{className:"flex items-start animate-fade-in",style:{animationDelay:"".concat(1.2+.1*r,"s")},children:[(0,l.jsx)(x.Z,{className:"w-5 h-5 text-primary mr-2 mt-0.5"}),(0,l.jsx)("span",{children:e})]},r))})]}),(0,l.jsxs)("div",{className:"flex justify-center space-x-4 animate-slide-up",style:{animationDelay:"1.6s"},children:[(0,l.jsxs)(N(),{href:"/dashboard/patient",className:"btn-secondary px-6 py-3 hover:scale-105 transition-transform",children:[(0,l.jsx)(f.Z,{className:"w-5 h-5 mr-2"}),"Back to Dashboard"]}),(0,l.jsx)("button",{onClick:startTest,disabled:B,className:"btn-primary px-6 py-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center",children:B?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("div",{className:"w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"}),"Starting..."]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(g.Z,{className:"w-5 h-5 mr-2"}),"Start Test"]})})]})]})})}},1490:function(e,r,n){"use strict";/*! js-cookie v3.0.5 | MIT */function assign(e){for(var r=1;r<arguments.length;r++){var n=arguments[r];for(var l in n)e[l]=n[l]}return e}function init(e,r){function set(n,l,c){if("undefined"!=typeof document){"number"==typeof(c=assign({},r,c)).expires&&(c.expires=new Date(Date.now()+864e5*c.expires)),c.expires&&(c.expires=c.expires.toUTCString()),n=encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var d="";for(var h in c)c[h]&&(d+="; "+h,!0!==c[h]&&(d+="="+c[h].split(";")[0]));return document.cookie=n+"="+e.write(l,n)+d}}return Object.create({set,get:function(r){if("undefined"!=typeof document&&(!arguments.length||r)){for(var n=document.cookie?document.cookie.split("; "):[],l={},c=0;c<n.length;c++){var d=n[c].split("="),h=d.slice(1).join("=");try{var x=decodeURIComponent(d[0]);if(l[x]=e.read(h,x),r===x)break}catch(e){}}return r?l[r]:l}},remove:function(e,r){set(e,"",assign({},r,{expires:-1}))},withAttributes:function(e){return init(this.converter,assign({},this.attributes,e))},withConverter:function(e){return init(assign({},this.converter,e),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(e)}})}n.d(r,{Z:function(){return l}});var l=init({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})},5925:function(e,r,n){"use strict";let l,c;n.r(r),n.d(r,{CheckmarkIcon:function(){return B},ErrorIcon:function(){return O},LoaderIcon:function(){return R},ToastBar:function(){return et},ToastIcon:function(){return M},Toaster:function(){return Ie},default:function(){return ea},resolveValue:function(){return T},toast:function(){return dist_n},useToaster:function(){return D},useToasterStore:function(){return I}});var d=n(2265);let h={data:""},t=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||h,x=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,f=/\/\*[^]*?\*\/|  +/g,g=/\n+/g,o=(e,r)=>{let n="",l="",c="";for(let d in e){let h=e[d];"@"==d[0]?"i"==d[1]?n=d+" "+h+";":l+="f"==d[1]?o(h,d):d+"{"+o(h,"k"==d[1]?"":r)+"}":"object"==typeof h?l+=o(h,r?r.replace(/([^,])+/g,e=>d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,r=>/&/.test(r)?r.replace(/&/g,e):e?e+" "+r:r)):d):null!=h&&(d=/^--/.test(d)?d:d.replace(/[A-Z]/g,"-$&").toLowerCase(),c+=o.p?o.p(d,h):d+":"+h+";")}return n+(r&&c?r+"{"+c+"}":c)+l},y={},s=e=>{if("object"==typeof e){let r="";for(let n in e)r+=n+s(e[n]);return r}return e},i=(e,r,n,l,c)=>{var d;let h=s(e),b=y[h]||(y[h]=(e=>{let r=0,n=11;for(;r<e.length;)n=101*n+e.charCodeAt(r++)>>>0;return"go"+n})(h));if(!y[b]){let r=h!==e?e:(e=>{let r,n,l=[{}];for(;r=x.exec(e.replace(f,""));)r[4]?l.shift():r[3]?(n=r[3].replace(g," ").trim(),l.unshift(l[0][n]=l[0][n]||{})):l[0][r[1]]=r[2].replace(g," ").trim();return l[0]})(e);y[b]=o(c?{["@keyframes "+b]:r}:r,n?"":"."+b)}let w=n&&y.g?y.g:null;return n&&(y.g=y[b]),d=y[b],w?r.data=r.data.replace(w,d):-1===r.data.indexOf(d)&&(r.data=l?d+r.data:r.data+d),b},p=(e,r,n)=>e.reduce((e,l,c)=>{let d=r[c];if(d&&d.call){let e=d(n),r=e&&e.props&&e.props.className||/^go/.test(e)&&e;d=r?"."+r:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==d?"":d)},"");function u(e){let r=this||{},n=e.call?e(r.p):e;return i(n.unshift?n.raw?p(n,[].slice.call(arguments,1),r.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(r.p):n),{}):n,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let b,w,N,k=u.bind({k:1});function m(e,r,n,l){o.p=r,b=e,w=n,N=l}function j(e,r){let n=this||{};return function(){let l=arguments;function a(c,d){let h=Object.assign({},c),x=h.className||a.className;n.p=Object.assign({theme:w&&w()},h),n.o=/ *go\d+/.test(x),h.className=u.apply(n,l)+(x?" "+x:""),r&&(h.ref=d);let f=e;return e[0]&&(f=h.as||e,delete h.as),N&&f[0]&&N(h),b(f,h)}return r?r(a):a}}var W=e=>"function"==typeof e,T=(e,r)=>W(e)?e(r):e,_=(l=0,()=>(++l).toString()),dist_b=()=>{if(void 0===c&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");c=!e||e.matches}return c},C=new Map,$=e=>{if(C.has(e))return;let r=setTimeout(()=>{C.delete(e),dist_u({type:4,toastId:e})},1e3);C.set(e,r)},J=e=>{let r=C.get(e);r&&clearTimeout(r)},v=(e,r)=>{switch(r.type){case 0:return{...e,toasts:[r.toast,...e.toasts].slice(0,20)};case 1:return r.toast.id&&J(r.toast.id),{...e,toasts:e.toasts.map(e=>e.id===r.toast.id?{...e,...r.toast}:e)};case 2:let{toast:n}=r;return e.toasts.find(e=>e.id===n.id)?v(e,{type:1,toast:n}):v(e,{type:0,toast:n});case 3:let{toastId:l}=r;return l?$(l):e.toasts.forEach(e=>{$(e.id)}),{...e,toasts:e.toasts.map(e=>e.id===l||void 0===l?{...e,visible:!1}:e)};case 4:return void 0===r.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==r.toastId)};case 5:return{...e,pausedAt:r.time};case 6:let c=r.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+c}))}}},S=[],A={toasts:[],pausedAt:void 0},dist_u=e=>{A=v(A,e),S.forEach(e=>{e(A)})},E={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[r,n]=(0,d.useState)(A);(0,d.useEffect)(()=>(S.push(n),()=>{let e=S.indexOf(n);e>-1&&S.splice(e,1)}),[r]);let l=r.toasts.map(r=>{var n,l;return{...e,...e[r.type],...r,duration:r.duration||(null==(n=e[r.type])?void 0:n.duration)||(null==e?void 0:e.duration)||E[r.type],style:{...e.style,...null==(l=e[r.type])?void 0:l.style,...r.style}}});return{...r,toasts:l}},G=(e,r="blank",n)=>({createdAt:Date.now(),visible:!0,type:r,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(null==n?void 0:n.id)||_()}),dist_h=e=>(r,n)=>{let l=G(r,e,n);return dist_u({type:2,toast:l}),l.id},dist_n=(e,r)=>dist_h("blank")(e,r);dist_n.error=dist_h("error"),dist_n.success=dist_h("success"),dist_n.loading=dist_h("loading"),dist_n.custom=dist_h("custom"),dist_n.dismiss=e=>{dist_u({type:3,toastId:e})},dist_n.remove=e=>dist_u({type:4,toastId:e}),dist_n.promise=(e,r,n)=>{let l=dist_n.loading(r.loading,{...n,...null==n?void 0:n.loading});return e.then(e=>(dist_n.success(T(r.success,e),{id:l,...n,...null==n?void 0:n.success}),e)).catch(e=>{dist_n.error(T(r.error,e),{id:l,...n,...null==n?void 0:n.error})}),e};var Z=(e,r)=>{dist_u({type:1,toast:{id:e,height:r}})},ee=()=>{dist_u({type:5,time:Date.now()})},D=e=>{let{toasts:r,pausedAt:n}=I(e);(0,d.useEffect)(()=>{if(n)return;let e=Date.now(),l=r.map(r=>{if(r.duration===1/0)return;let n=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(n<0){r.visible&&dist_n.dismiss(r.id);return}return setTimeout(()=>dist_n.dismiss(r.id),n)});return()=>{l.forEach(e=>e&&clearTimeout(e))}},[r,n]);let l=(0,d.useCallback)(()=>{n&&dist_u({type:6,time:Date.now()})},[n]),c=(0,d.useCallback)((e,n)=>{let{reverseOrder:l=!1,gutter:c=8,defaultPosition:d}=n||{},h=r.filter(r=>(r.position||d)===(e.position||d)&&r.height),x=h.findIndex(r=>r.id===e.id),f=h.filter((e,r)=>r<x&&e.visible).length;return h.filter(e=>e.visible).slice(...l?[f+1]:[0,f]).reduce((e,r)=>e+(r.height||0)+c,0)},[r]);return{toasts:r,handlers:{updateHeight:Z,startPause:ee,endPause:l,calculateOffset:c}}},P=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,q=k`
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

  animation: ${P} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${q} 0.15s ease-out forwards;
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
`,R=j("div")`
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
}`,U=k`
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

  animation: ${F} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${U} 0.2s ease-out forwards;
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
`,H=j("div")`
  position: absolute;
`,Q=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,V=k`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Y=j("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${V} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:r,type:n,iconTheme:l}=e;return void 0!==r?"string"==typeof r?d.createElement(Y,null,r):r:"blank"===n?null:d.createElement(Q,null,d.createElement(R,{...l}),"loading"!==n&&d.createElement(H,null,"error"===n?d.createElement(O,{...l}):d.createElement(B,{...l})))},ye=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ge=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,K=j("div")`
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
`,Ae=(e,r)=>{let n=e.includes("top")?1:-1,[l,c]=dist_b()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ye(n),ge(n)];return{animation:r?`${k(l)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},et=d.memo(({toast:e,position:r,style:n,children:l})=>{let c=e.height?Ae(e.position||r||"top-center",e.visible):{opacity:0},h=d.createElement(M,{toast:e}),x=d.createElement(X,{...e.ariaProps},T(e.message,e));return d.createElement(K,{className:e.className,style:{...c,...n,...e.style}},"function"==typeof l?l({icon:h,message:x}):d.createElement(d.Fragment,null,h,x))});m(d.createElement);var Ee=({id:e,className:r,style:n,onHeightUpdate:l,children:c})=>{let h=d.useCallback(r=>{if(r){let i=()=>{l(e,r.getBoundingClientRect().height)};i(),new MutationObserver(i).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,l]);return d.createElement("div",{ref:h,className:r,style:n},c)},Re=(e,r)=>{let n=e.includes("top"),l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:dist_b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...n?{top:0}:{bottom:0},...l}},es=u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ie=({reverseOrder:e,position:r="top-center",toastOptions:n,gutter:l,children:c,containerStyle:h,containerClassName:x})=>{let{toasts:f,handlers:g}=D(n);return d.createElement("div",{style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...h},className:x,onMouseEnter:g.startPause,onMouseLeave:g.endPause},f.map(n=>{let h=n.position||r,x=Re(h,g.calculateOffset(n,{reverseOrder:e,gutter:l,defaultPosition:r}));return d.createElement(Ee,{id:n.id,key:n.id,onHeightUpdate:g.updateHeight,className:n.visible?es:"",style:x},"custom"===n.type?T(n.message,n):c?c(n):d.createElement(et,{toast:n,position:h}))}))},ea=dist_n}},function(e){e.O(0,[221,971,472,744],function(){return e(e.s=1952)}),_N_E=e.O()}]);