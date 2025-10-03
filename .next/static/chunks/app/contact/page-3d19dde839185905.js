(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[327],{2898:function(e,r,n){"use strict";n.d(r,{Z:function(){return createLucideIcon}});var l=n(2265),c={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let toKebabCase=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),createLucideIcon=(e,r)=>{let n=(0,l.forwardRef)(({color:n="currentColor",size:d=24,strokeWidth:h=2,absoluteStrokeWidth:x,children:f,...g},y)=>(0,l.createElement)("svg",{ref:y,...c,width:d,height:d,stroke:n,strokeWidth:x?24*Number(h)/Number(d):h,className:`lucide lucide-${toKebabCase(e)}`,...g},[...r.map(([e,r])=>(0,l.createElement)(e,r)),...(Array.isArray(f)?f:[f])||[]]));return n.displayName=`${e}`,n}},6141:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]])},6020:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]])},5750:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]])},121:function(e,r,n){Promise.resolve().then(n.bind(n,6277))},6277:function(e,r,n){"use strict";n.r(r),n.d(r,{default:function(){return ContactPage}});var l=n(7437),c=n(2265),d=n(2898);let h=(0,d.Z)("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]),x=(0,d.Z)("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]),f=(0,d.Z)("MapPin",[["path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",key:"2oe9fu"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);var g=n(6141),y=n(6020);let b=(0,d.Z)("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]),w=(0,d.Z)("HelpCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var N=n(5750),k=n(5925);function ContactPage(){let[e,r]=(0,c.useState)({name:"",email:"",subject:"",message:"",category:"general"}),[n,d]=(0,c.useState)(!1),handleSubmit=async e=>{e.preventDefault(),d(!0);try{await new Promise(e=>setTimeout(e,1e3)),k.default.success("Message sent successfully! We'll get back to you soon."),r({name:"",email:"",subject:"",message:"",category:"general"})}catch(e){k.default.error("Failed to send message. Please try again.")}finally{d(!1)}},_=[{icon:(0,l.jsx)(h,{className:"w-6 h-6 text-primary"}),title:"Email Support",details:"support@brainwarrior.ai",description:"Get help with your account and technical issues"},{icon:(0,l.jsx)(x,{className:"w-6 h-6 text-accent"}),title:"Phone Support",details:"+1 (555) 123-4567",description:"Speak with our support team directly"},{icon:(0,l.jsx)(f,{className:"w-6 h-6 text-primary"}),title:"Office Address",details:"123 Healthcare Ave, Medical District, NY 10001",description:"Visit our headquarters for in-person support"},{icon:(0,l.jsx)(g.Z,{className:"w-6 h-6 text-accent"}),title:"Business Hours",details:"Mon-Fri: 9AM-6PM EST",description:"We're here to help during business hours"}];return(0,l.jsxs)("div",{className:"min-h-screen bg-bg",children:[(0,l.jsxs)("section",{className:"gradient-bg brain-pattern py-20",style:{background:"linear-gradient(135deg, #0B6E80 0%, #2EA8E5 100%)",position:"relative"},children:[(0,l.jsx)("div",{className:"absolute inset-0 bg-black/20"}),(0,l.jsx)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:(0,l.jsxs)("div",{className:"text-center text-white",children:[(0,l.jsx)("h1",{className:"text-4xl md:text-6xl font-bold mb-6 animate-fade-in text-white",children:"Contact Us"}),(0,l.jsx)("p",{className:"text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto animate-slide-up font-medium",children:"Get in touch with our support team. We're here to help you with any questions or concerns."})]})})]}),(0,l.jsx)("section",{className:"py-20 bg-white",children:(0,l.jsx)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:(0,l.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",children:_.map((e,r)=>(0,l.jsxs)("div",{className:"card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in",style:{animationDelay:"".concat(.1*r,"s")},children:[(0,l.jsx)("div",{className:"flex justify-center mb-4",children:e.icon}),(0,l.jsx)("h3",{className:"text-lg font-semibold text-dark mb-2",children:e.title}),(0,l.jsx)("p",{className:"text-primary font-medium mb-2",children:e.details}),(0,l.jsx)("p",{className:"text-sm text-gray-600",children:e.description})]},r))})})}),(0,l.jsx)("section",{className:"py-20 bg-gradient-to-br from-soft/20 to-white",children:(0,l.jsxs)("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,l.jsxs)("div",{className:"text-center mb-12",children:[(0,l.jsx)("h2",{className:"text-3xl md:text-4xl font-bold text-dark mb-6",children:"Send us a Message"}),(0,l.jsx)("p",{className:"text-xl text-gray-600",children:"Have a question or need help? Fill out the form below and we'll get back to you."})]}),(0,l.jsx)("div",{className:"form-container",children:(0,l.jsxs)("form",{onSubmit:handleSubmit,className:"space-y-6",children:[(0,l.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"name",className:"block text-sm font-medium text-dark mb-2",children:"Full Name"}),(0,l.jsx)("input",{type:"text",id:"name",required:!0,value:e.name,onChange:e=>r(r=>({...r,name:e.target.value})),className:"form-input",placeholder:"Enter your full name"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"email",className:"block text-sm font-medium text-dark mb-2",children:"Email Address"}),(0,l.jsx)("input",{type:"email",id:"email",required:!0,value:e.email,onChange:e=>r(r=>({...r,email:e.target.value})),className:"form-input",placeholder:"Enter your email"})]})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"category",className:"block text-sm font-medium text-dark mb-2",children:"Category"}),(0,l.jsxs)("select",{id:"category",value:e.category,onChange:e=>r(r=>({...r,category:e.target.value})),className:"form-select",children:[(0,l.jsx)("option",{value:"general",children:"General Inquiry"}),(0,l.jsx)("option",{value:"technical",children:"Technical Support"}),(0,l.jsx)("option",{value:"billing",children:"Billing Question"}),(0,l.jsx)("option",{value:"feature",children:"Feature Request"}),(0,l.jsx)("option",{value:"bug",children:"Bug Report"})]})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"subject",className:"block text-sm font-medium text-dark mb-2",children:"Subject"}),(0,l.jsx)("input",{type:"text",id:"subject",required:!0,value:e.subject,onChange:e=>r(r=>({...r,subject:e.target.value})),className:"w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-dark placeholder-gray-500",placeholder:"Enter the subject"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"message",className:"block text-sm font-medium text-dark mb-2",children:"Message"}),(0,l.jsx)("textarea",{id:"message",rows:6,required:!0,value:e.message,onChange:e=>r(r=>({...r,message:e.target.value})),className:"form-textarea",placeholder:"Enter your message"})]}),(0,l.jsx)("button",{type:"submit",disabled:n,className:"w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center",children:n?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("div",{className:"animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"}),"Sending..."]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(y.Z,{className:"w-5 h-5 mr-2"}),"Send Message"]})})]})})]})}),(0,l.jsx)("section",{className:"py-20 bg-white",children:(0,l.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,l.jsxs)("div",{className:"text-center mb-16",children:[(0,l.jsx)("h2",{className:"text-3xl md:text-4xl font-bold text-dark mb-6",children:"Frequently Asked Questions"}),(0,l.jsx)("p",{className:"text-xl text-gray-600 max-w-3xl mx-auto",children:"Quick answers to common questions about BrainWarrior AI"})]}),(0,l.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8",children:[{question:"How do I reset my password?",answer:"Click on 'Forgot Password' on the login page and follow the instructions sent to your email."},{question:"Is my data secure?",answer:"Yes, we use enterprise-grade security and are HIPAA compliant. Your data is encrypted and never shared without consent."},{question:"How accurate are the test results?",answer:"Our AI has achieved 95% accuracy in clinical validation studies, making it one of the most reliable early dementia detection tools."},{question:"Can I use BrainWarrior AI in my language?",answer:"Yes, we support 18+ languages with real-time translation. You can switch languages at any time."},{question:"How long does an assessment take?",answer:"A complete assessment typically takes 20-30 minutes, including cognitive tests, speech analysis, and questionnaire completion."},{question:"What should I do with my results?",answer:"Results are for informational purposes. We recommend sharing them with your healthcare provider for professional interpretation."}].map((e,r)=>(0,l.jsxs)("div",{className:"card animate-fade-in",style:{animationDelay:"".concat(.1*r,"s")},children:[(0,l.jsx)("h3",{className:"text-lg font-semibold text-dark mb-3",children:e.question}),(0,l.jsx)("p",{className:"text-gray-600",children:e.answer})]},r))})]})}),(0,l.jsx)("section",{className:"py-20 bg-gradient-to-br from-soft/20 to-white",children:(0,l.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,l.jsxs)("div",{className:"text-center mb-16",children:[(0,l.jsx)("h2",{className:"text-3xl md:text-4xl font-bold text-dark mb-6",children:"Other Ways to Get Help"}),(0,l.jsx)("p",{className:"text-xl text-gray-600",children:"Explore additional support resources"})]}),(0,l.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-8",children:[(0,l.jsxs)("div",{className:"card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2",children:[(0,l.jsx)("div",{className:"flex justify-center mb-4",children:(0,l.jsx)(b,{className:"w-8 h-8 text-primary"})}),(0,l.jsx)("h3",{className:"text-xl font-semibold text-dark mb-3",children:"Live Chat"}),(0,l.jsx)("p",{className:"text-gray-600 mb-4",children:"Chat with our support team in real-time for immediate assistance."}),(0,l.jsx)("button",{className:"btn-primary",children:"Start Chat"})]}),(0,l.jsxs)("div",{className:"card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2",children:[(0,l.jsx)("div",{className:"flex justify-center mb-4",children:(0,l.jsx)(w,{className:"w-8 h-8 text-accent"})}),(0,l.jsx)("h3",{className:"text-xl font-semibold text-dark mb-3",children:"Help Center"}),(0,l.jsx)("p",{className:"text-gray-600 mb-4",children:"Browse our comprehensive knowledge base for detailed guides and tutorials."}),(0,l.jsx)("button",{className:"btn-secondary",children:"Visit Help Center"})]}),(0,l.jsxs)("div",{className:"card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2",children:[(0,l.jsx)("div",{className:"flex justify-center mb-4",children:(0,l.jsx)(N.Z,{className:"w-8 h-8 text-primary"})}),(0,l.jsx)("h3",{className:"text-xl font-semibold text-dark mb-3",children:"Community Forum"}),(0,l.jsx)("p",{className:"text-gray-600 mb-4",children:"Connect with other users and share experiences in our community forum."}),(0,l.jsx)("button",{className:"btn-primary",children:"Join Community"})]})]})]})})]})}},622:function(e,r,n){"use strict";/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l=n(2265),c=Symbol.for("react.element"),d=Symbol.for("react.fragment"),h=Object.prototype.hasOwnProperty,x=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function q(e,r,n){var l,d={},g=null,y=null;for(l in void 0!==n&&(g=""+n),void 0!==r.key&&(g=""+r.key),void 0!==r.ref&&(y=r.ref),r)h.call(r,l)&&!f.hasOwnProperty(l)&&(d[l]=r[l]);if(e&&e.defaultProps)for(l in r=e.defaultProps)void 0===d[l]&&(d[l]=r[l]);return{$$typeof:c,type:e,key:g,ref:y,props:d,_owner:x.current}}r.Fragment=d,r.jsx=q,r.jsxs=q},7437:function(e,r,n){"use strict";e.exports=n(622)},5925:function(e,r,n){"use strict";let l,c;n.r(r),n.d(r,{CheckmarkIcon:function(){return Y},ErrorIcon:function(){return H},LoaderIcon:function(){return L},ToastBar:function(){return ea},ToastIcon:function(){return M},Toaster:function(){return Ie},default:function(){return er},resolveValue:function(){return T},toast:function(){return dist_n},useToaster:function(){return D},useToasterStore:function(){return I}});var d=n(2265);let h={data:""},t=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||h,x=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,f=/\/\*[^]*?\*\/|  +/g,g=/\n+/g,o=(e,r)=>{let n="",l="",c="";for(let d in e){let h=e[d];"@"==d[0]?"i"==d[1]?n=d+" "+h+";":l+="f"==d[1]?o(h,d):d+"{"+o(h,"k"==d[1]?"":r)+"}":"object"==typeof h?l+=o(h,r?r.replace(/([^,])+/g,e=>d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,r=>/&/.test(r)?r.replace(/&/g,e):e?e+" "+r:r)):d):null!=h&&(d=/^--/.test(d)?d:d.replace(/[A-Z]/g,"-$&").toLowerCase(),c+=o.p?o.p(d,h):d+":"+h+";")}return n+(r&&c?r+"{"+c+"}":c)+l},y={},s=e=>{if("object"==typeof e){let r="";for(let n in e)r+=n+s(e[n]);return r}return e},i=(e,r,n,l,c)=>{var d;let h=s(e),b=y[h]||(y[h]=(e=>{let r=0,n=11;for(;r<e.length;)n=101*n+e.charCodeAt(r++)>>>0;return"go"+n})(h));if(!y[b]){let r=h!==e?e:(e=>{let r,n,l=[{}];for(;r=x.exec(e.replace(f,""));)r[4]?l.shift():r[3]?(n=r[3].replace(g," ").trim(),l.unshift(l[0][n]=l[0][n]||{})):l[0][r[1]]=r[2].replace(g," ").trim();return l[0]})(e);y[b]=o(c?{["@keyframes "+b]:r}:r,n?"":"."+b)}let w=n&&y.g?y.g:null;return n&&(y.g=y[b]),d=y[b],w?r.data=r.data.replace(w,d):-1===r.data.indexOf(d)&&(r.data=l?d+r.data:r.data+d),b},p=(e,r,n)=>e.reduce((e,l,c)=>{let d=r[c];if(d&&d.call){let e=d(n),r=e&&e.props&&e.props.className||/^go/.test(e)&&e;d=r?"."+r:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==d?"":d)},"");function u(e){let r=this||{},n=e.call?e(r.p):e;return i(n.unshift?n.raw?p(n,[].slice.call(arguments,1),r.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(r.p):n),{}):n,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let b,w,N,k=u.bind({k:1});function m(e,r,n,l){o.p=r,b=e,w=n,N=l}function j(e,r){let n=this||{};return function(){let l=arguments;function a(c,d){let h=Object.assign({},c),x=h.className||a.className;n.p=Object.assign({theme:w&&w()},h),n.o=/ *go\d+/.test(x),h.className=u.apply(n,l)+(x?" "+x:""),r&&(h.ref=d);let f=e;return e[0]&&(f=h.as||e,delete h.as),N&&f[0]&&N(h),b(f,h)}return r?r(a):a}}var W=e=>"function"==typeof e,T=(e,r)=>W(e)?e(r):e,_=(l=0,()=>(++l).toString()),dist_b=()=>{if(void 0===c&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");c=!e||e.matches}return c},E=new Map,$=e=>{if(E.has(e))return;let r=setTimeout(()=>{E.delete(e),dist_u({type:4,toastId:e})},1e3);E.set(e,r)},J=e=>{let r=E.get(e);r&&clearTimeout(r)},v=(e,r)=>{switch(r.type){case 0:return{...e,toasts:[r.toast,...e.toasts].slice(0,20)};case 1:return r.toast.id&&J(r.toast.id),{...e,toasts:e.toasts.map(e=>e.id===r.toast.id?{...e,...r.toast}:e)};case 2:let{toast:n}=r;return e.toasts.find(e=>e.id===n.id)?v(e,{type:1,toast:n}):v(e,{type:0,toast:n});case 3:let{toastId:l}=r;return l?$(l):e.toasts.forEach(e=>{$(e.id)}),{...e,toasts:e.toasts.map(e=>e.id===l||void 0===l?{...e,visible:!1}:e)};case 4:return void 0===r.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==r.toastId)};case 5:return{...e,pausedAt:r.time};case 6:let c=r.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+c}))}}},C=[],A={toasts:[],pausedAt:void 0},dist_u=e=>{A=v(A,e),C.forEach(e=>{e(A)})},S={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[r,n]=(0,d.useState)(A);(0,d.useEffect)(()=>(C.push(n),()=>{let e=C.indexOf(n);e>-1&&C.splice(e,1)}),[r]);let l=r.toasts.map(r=>{var n,l;return{...e,...e[r.type],...r,duration:r.duration||(null==(n=e[r.type])?void 0:n.duration)||(null==e?void 0:e.duration)||S[r.type],style:{...e.style,...null==(l=e[r.type])?void 0:l.style,...r.style}}});return{...r,toasts:l}},G=(e,r="blank",n)=>({createdAt:Date.now(),visible:!0,type:r,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(null==n?void 0:n.id)||_()}),dist_h=e=>(r,n)=>{let l=G(r,e,n);return dist_u({type:2,toast:l}),l.id},dist_n=(e,r)=>dist_h("blank")(e,r);dist_n.error=dist_h("error"),dist_n.success=dist_h("success"),dist_n.loading=dist_h("loading"),dist_n.custom=dist_h("custom"),dist_n.dismiss=e=>{dist_u({type:3,toastId:e})},dist_n.remove=e=>dist_u({type:4,toastId:e}),dist_n.promise=(e,r,n)=>{let l=dist_n.loading(r.loading,{...n,...null==n?void 0:n.loading});return e.then(e=>(dist_n.success(T(r.success,e),{id:l,...n,...null==n?void 0:n.success}),e)).catch(e=>{dist_n.error(T(r.error,e),{id:l,...n,...null==n?void 0:n.error})}),e};var Z=(e,r)=>{dist_u({type:1,toast:{id:e,height:r}})},ee=()=>{dist_u({type:5,time:Date.now()})},D=e=>{let{toasts:r,pausedAt:n}=I(e);(0,d.useEffect)(()=>{if(n)return;let e=Date.now(),l=r.map(r=>{if(r.duration===1/0)return;let n=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(n<0){r.visible&&dist_n.dismiss(r.id);return}return setTimeout(()=>dist_n.dismiss(r.id),n)});return()=>{l.forEach(e=>e&&clearTimeout(e))}},[r,n]);let l=(0,d.useCallback)(()=>{n&&dist_u({type:6,time:Date.now()})},[n]),c=(0,d.useCallback)((e,n)=>{let{reverseOrder:l=!1,gutter:c=8,defaultPosition:d}=n||{},h=r.filter(r=>(r.position||d)===(e.position||d)&&r.height),x=h.findIndex(r=>r.id===e.id),f=h.filter((e,r)=>r<x&&e.visible).length;return h.filter(e=>e.visible).slice(...l?[f+1]:[0,f]).reduce((e,r)=>e+(r.height||0)+c,0)},[r]);return{toasts:r,handlers:{updateHeight:Z,startPause:ee,endPause:l,calculateOffset:c}}},O=k`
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
}`,F=k`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,H=j("div")`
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
    animation: ${F} 0.15s ease-out forwards;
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
`,L=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${z} 1s linear infinite;
`,R=k`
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
}`,Y=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${R} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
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
`,U=j("div")`
  position: absolute;
`,V=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Q=k`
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
  animation: ${Q} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:r,type:n,iconTheme:l}=e;return void 0!==r?"string"==typeof r?d.createElement(K,null,r):r:"blank"===n?null:d.createElement(V,null,d.createElement(L,{...l}),"loading"!==n&&d.createElement(U,null,"error"===n?d.createElement(H,{...l}):d.createElement(Y,{...l})))},ye=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ge=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,X=j("div")`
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
`,Ae=(e,r)=>{let n=e.includes("top")?1:-1,[l,c]=dist_b()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ye(n),ge(n)];return{animation:r?`${k(l)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},ea=d.memo(({toast:e,position:r,style:n,children:l})=>{let c=e.height?Ae(e.position||r||"top-center",e.visible):{opacity:0},h=d.createElement(M,{toast:e}),x=d.createElement(et,{...e.ariaProps},T(e.message,e));return d.createElement(X,{className:e.className,style:{...c,...n,...e.style}},"function"==typeof l?l({icon:h,message:x}):d.createElement(d.Fragment,null,h,x))});m(d.createElement);var Ee=({id:e,className:r,style:n,onHeightUpdate:l,children:c})=>{let h=d.useCallback(r=>{if(r){let i=()=>{l(e,r.getBoundingClientRect().height)};i(),new MutationObserver(i).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,l]);return d.createElement("div",{ref:h,className:r,style:n},c)},Re=(e,r)=>{let n=e.includes("top"),l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:dist_b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...n?{top:0}:{bottom:0},...l}},es=u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ie=({reverseOrder:e,position:r="top-center",toastOptions:n,gutter:l,children:c,containerStyle:h,containerClassName:x})=>{let{toasts:f,handlers:g}=D(n);return d.createElement("div",{style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...h},className:x,onMouseEnter:g.startPause,onMouseLeave:g.endPause},f.map(n=>{let h=n.position||r,x=Re(h,g.calculateOffset(n,{reverseOrder:e,gutter:l,defaultPosition:r}));return d.createElement(Ee,{id:n.id,key:n.id,onHeightUpdate:g.updateHeight,className:n.visible?es:"",style:x},"custom"===n.type?T(n.message,n):c?c(n):d.createElement(ea,{toast:n,position:h}))}))},er=dist_n}},function(e){e.O(0,[971,472,744],function(){return e(e.s=121)}),_N_E=e.O()}]);