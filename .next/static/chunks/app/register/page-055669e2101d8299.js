(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[11],{2457:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]])},272:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Brain",[["path",{d:"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z",key:"1mhkh5"}],["path",{d:"M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z",key:"1d6s00"}]])},7216:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]])},9670:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]])},9036:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Shield",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",key:"1irkt0"}]])},7607:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Stethoscope",[["path",{d:"M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3",key:"1jd90r"}],["path",{d:"M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4",key:"126ukv"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]])},5750:function(e,r,n){"use strict";n.d(r,{Z:function(){return c}});var l=n(2898);let c=(0,l.Z)("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]])},3016:function(e,r,n){Promise.resolve().then(n.bind(n,7778))},9560:function(e,r,n){"use strict";n.r(r),n.d(r,{AuthProvider:function(){return AuthProvider},useAuth:function(){return useAuth}});var l=n(7437),c=n(2265),d=n(1490);let f=(0,c.createContext)(void 0);function AuthProvider(e){let{children:r}=e,[n,h]=(0,c.useState)(null),[g,y]=(0,c.useState)(!0);(0,c.useEffect)(()=>{let e=d.Z.get("auth-token"),r=d.Z.get("user-data");if(e&&r)try{h(JSON.parse(r))}catch(e){console.error("Error parsing user data:",e),d.Z.remove("auth-token"),d.Z.remove("user-data")}y(!1)},[]);let login=async(e,r,n)=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:"1",role:n,name:"John Doe",email:e,language:"en",verified:!0};return h(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Login error:",e),!1}},register=async e=>{try{await new Promise(e=>setTimeout(e,1e3));let r={id:Date.now().toString(),role:e.role,name:e.name,email:e.email,language:e.language||"en",verified:!1};return h(r),d.Z.set("auth-token","mock-token",{expires:7}),d.Z.set("user-data",JSON.stringify(r),{expires:7}),!0}catch(e){return console.error("Registration error:",e),!1}};return(0,l.jsx)(f.Provider,{value:{user:n,login,logout:()=>{h(null),d.Z.remove("auth-token"),d.Z.remove("user-data")},register,loading:g},children:r})}function useAuth(){let e=(0,c.useContext)(f);if(void 0===e)throw Error("useAuth must be used within an AuthProvider");return e}},7778:function(e,r,n){"use strict";n.r(r),n.d(r,{default:function(){return RegisterPage}});var l=n(7437),c=n(2265),d=n(1396),f=n.n(d),h=n(4033),g=n(9560),y=n(7607),x=n(2457),b=n(5750),w=n(9036),k=n(272),N=n(7216),C=n(9670),E=n(5925);function RegisterPage(){let[e,r]=(0,c.useState)({name:"",email:"",password:"",confirmPassword:"",role:"patient",language:"en",agreeToTerms:!1}),[n,d]=(0,c.useState)(!1),[_,P]=(0,c.useState)(!1),[A,S]=(0,c.useState)(!1),{register:O,user:R}=(0,g.useAuth)(),z=(0,h.useRouter)(),F=(0,h.useSearchParams)();(0,c.useEffect)(()=>{let e=F.get("role");e&&r(r=>({...r,role:e}))},[F]),(0,c.useEffect)(()=>{if(R){let e=getDashboardPath(R.role);z.push(e)}},[R,z]);let getDashboardPath=e=>{switch(e){case"doctor":return"/dashboard/doctor";case"faculty":return"/dashboard/faculty";case"guardian":return"/dashboard/guardian";case"admin":return"/dashboard/admin";default:return"/dashboard/patient"}},getRoleDescription=e=>{switch(e){case"doctor":return"Access patient screening results and clinical decision support tools";case"faculty":return"Research access to anonymized data and advanced analytics";case"guardian":return"Monitor your loved one's cognitive health and receive updates";case"admin":return"System administration and user management capabilities";default:return"Take cognitive screening tests and track your brain health"}},handleSubmit=async r=>{if(r.preventDefault(),e.password!==e.confirmPassword){E.default.error("Passwords do not match");return}if(!e.agreeToTerms){E.default.error("Please agree to the terms and conditions");return}S(!0);try{let r=await O(e);if(r){E.default.success("Registration successful!");let r=getDashboardPath(e.role);z.push(r)}else E.default.error("Registration failed. Please try again.")}catch(e){E.default.error("Registration failed. Please try again.")}finally{S(!1)}},B=[{value:"patient",label:"Patient",icon:(0,l.jsx)(b.Z,{className:"w-5 h-5"})},{value:"guardian",label:"Guardian",icon:(0,l.jsx)(b.Z,{className:"w-5 h-5"})},{value:"doctor",label:"Doctor",icon:(0,l.jsx)(y.Z,{className:"w-5 h-5"})},{value:"faculty",label:"Faculty",icon:(0,l.jsx)(x.Z,{className:"w-5 h-5"})},{value:"admin",label:"Admin",icon:(0,l.jsx)(w.Z,{className:"w-5 h-5"})}];return(0,l.jsx)("div",{className:"min-h-screen bg-gradient-to-br from-soft/30 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8",children:(0,l.jsxs)("div",{className:"max-w-md w-full space-y-8",children:[(0,l.jsxs)("div",{className:"text-center",children:[(0,l.jsx)("div",{className:"flex justify-center mb-6",children:(0,l.jsx)("div",{className:"w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center",children:(0,l.jsx)(k.Z,{className:"w-8 h-8 text-white"})})}),(0,l.jsx)("h2",{className:"text-3xl font-bold text-dark",children:"Create Your Account"}),(0,l.jsx)("p",{className:"mt-2 text-gray-600",children:"Join BrainWarrior AI and start your brain health journey"})]}),(0,l.jsxs)("div",{className:"card",children:[(0,l.jsxs)("form",{onSubmit:handleSubmit,className:"space-y-6",children:[(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{className:"block text-sm font-medium text-dark mb-3",children:"Select Your Role"}),(0,l.jsx)("div",{className:"grid grid-cols-1 gap-3",children:B.map(n=>(0,l.jsxs)("label",{className:"flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all ".concat(e.role===n.value?"border-primary bg-primary/5":"border-gray-200 hover:border-primary/50"),children:[(0,l.jsx)("input",{type:"radio",name:"role",value:n.value,checked:e.role===n.value,onChange:e=>r(r=>({...r,role:e.target.value})),className:"sr-only"}),(0,l.jsxs)("div",{className:"flex items-center",children:[(0,l.jsx)("div",{className:"mr-3 ".concat(e.role===n.value?"text-primary":"text-gray-400"),children:n.icon}),(0,l.jsxs)("div",{children:[(0,l.jsx)("div",{className:"font-medium text-dark",children:n.label}),(0,l.jsx)("div",{className:"text-sm text-gray-600",children:getRoleDescription(n.value)})]})]})]},n.value))})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"name",className:"block text-sm font-medium text-dark mb-2",children:"Full Name"}),(0,l.jsx)("input",{id:"name",name:"name",type:"text",required:!0,value:e.name,onChange:e=>r(r=>({...r,name:e.target.value})),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Enter your full name"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"email",className:"block text-sm font-medium text-dark mb-2",children:"Email Address"}),(0,l.jsx)("input",{id:"email",name:"email",type:"email",required:!0,value:e.email,onChange:e=>r(r=>({...r,email:e.target.value})),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Enter your email"})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"language",className:"block text-sm font-medium text-dark mb-2",children:"Preferred Language"}),(0,l.jsx)("select",{id:"language",name:"language",value:e.language,onChange:e=>r(r=>({...r,language:e.target.value})),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",children:[{value:"en",label:"English"},{value:"hi",label:"Hindi"},{value:"mr",label:"Marathi"},{value:"ta",label:"Tamil"},{value:"te",label:"Telugu"},{value:"bn",label:"Bengali"}].map(e=>(0,l.jsx)("option",{value:e.value,children:e.label},e.value))})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"password",className:"block text-sm font-medium text-dark mb-2",children:"Password"}),(0,l.jsxs)("div",{className:"relative",children:[(0,l.jsx)("input",{id:"password",name:"password",type:n?"text":"password",required:!0,value:e.password,onChange:e=>r(r=>({...r,password:e.target.value})),className:"w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Create a password"}),(0,l.jsx)("button",{type:"button",onClick:()=>d(!n),className:"absolute inset-y-0 right-0 pr-3 flex items-center",children:n?(0,l.jsx)(N.Z,{className:"w-5 h-5 text-gray-400"}):(0,l.jsx)(C.Z,{className:"w-5 h-5 text-gray-400"})})]})]}),(0,l.jsxs)("div",{children:[(0,l.jsx)("label",{htmlFor:"confirmPassword",className:"block text-sm font-medium text-dark mb-2",children:"Confirm Password"}),(0,l.jsxs)("div",{className:"relative",children:[(0,l.jsx)("input",{id:"confirmPassword",name:"confirmPassword",type:_?"text":"password",required:!0,value:e.confirmPassword,onChange:e=>r(r=>({...r,confirmPassword:e.target.value})),className:"w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",placeholder:"Confirm your password"}),(0,l.jsx)("button",{type:"button",onClick:()=>P(!_),className:"absolute inset-y-0 right-0 pr-3 flex items-center",children:_?(0,l.jsx)(N.Z,{className:"w-5 h-5 text-gray-400"}):(0,l.jsx)(C.Z,{className:"w-5 h-5 text-gray-400"})})]})]}),(0,l.jsxs)("div",{className:"flex items-start",children:[(0,l.jsx)("input",{id:"agreeToTerms",name:"agreeToTerms",type:"checkbox",checked:e.agreeToTerms,onChange:e=>r(r=>({...r,agreeToTerms:e.target.checked})),className:"mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"}),(0,l.jsxs)("label",{htmlFor:"agreeToTerms",className:"ml-3 text-sm text-gray-600",children:["I agree to the"," ",(0,l.jsx)(f(),{href:"/terms",className:"text-primary hover:text-accent",children:"Terms of Service"})," ","and"," ",(0,l.jsx)(f(),{href:"/privacy",className:"text-primary hover:text-accent",children:"Privacy Policy"})]})]}),(0,l.jsx)("button",{type:"submit",disabled:A||!e.agreeToTerms,className:"w-full btn-primary py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed",children:A?"Creating Account...":"Create Account"})]}),(0,l.jsx)("div",{className:"mt-6 text-center",children:(0,l.jsxs)("p",{className:"text-gray-600",children:["Already have an account?"," ",(0,l.jsx)(f(),{href:"/login",className:"text-primary hover:text-accent font-medium",children:"Sign in here"})]})})]})]})})}},4033:function(e,r,n){e.exports=n(94)},1490:function(e,r,n){"use strict";/*! js-cookie v3.0.5 | MIT */function assign(e){for(var r=1;r<arguments.length;r++){var n=arguments[r];for(var l in n)e[l]=n[l]}return e}function init(e,r){function set(n,l,c){if("undefined"!=typeof document){"number"==typeof(c=assign({},r,c)).expires&&(c.expires=new Date(Date.now()+864e5*c.expires)),c.expires&&(c.expires=c.expires.toUTCString()),n=encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var d="";for(var f in c)c[f]&&(d+="; "+f,!0!==c[f]&&(d+="="+c[f].split(";")[0]));return document.cookie=n+"="+e.write(l,n)+d}}return Object.create({set,get:function(r){if("undefined"!=typeof document&&(!arguments.length||r)){for(var n=document.cookie?document.cookie.split("; "):[],l={},c=0;c<n.length;c++){var d=n[c].split("="),f=d.slice(1).join("=");try{var h=decodeURIComponent(d[0]);if(l[h]=e.read(f,h),r===h)break}catch(e){}}return r?l[r]:l}},remove:function(e,r){set(e,"",assign({},r,{expires:-1}))},withAttributes:function(e){return init(this.converter,assign({},this.attributes,e))},withConverter:function(e){return init(assign({},this.converter,e),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(e)}})}n.d(r,{Z:function(){return l}});var l=init({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})},5925:function(e,r,n){"use strict";let l,c;n.r(r),n.d(r,{CheckmarkIcon:function(){return q},ErrorIcon:function(){return z},LoaderIcon:function(){return B},ToastBar:function(){return et},ToastIcon:function(){return M},Toaster:function(){return Ie},default:function(){return ea},resolveValue:function(){return T},toast:function(){return dist_n},useToaster:function(){return D},useToasterStore:function(){return I}});var d=n(2265);let f={data:""},t=e=>"object"==typeof window?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||f,h=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,g=/\/\*[^]*?\*\/|  +/g,y=/\n+/g,o=(e,r)=>{let n="",l="",c="";for(let d in e){let f=e[d];"@"==d[0]?"i"==d[1]?n=d+" "+f+";":l+="f"==d[1]?o(f,d):d+"{"+o(f,"k"==d[1]?"":r)+"}":"object"==typeof f?l+=o(f,r?r.replace(/([^,])+/g,e=>d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,r=>/&/.test(r)?r.replace(/&/g,e):e?e+" "+r:r)):d):null!=f&&(d=/^--/.test(d)?d:d.replace(/[A-Z]/g,"-$&").toLowerCase(),c+=o.p?o.p(d,f):d+":"+f+";")}return n+(r&&c?r+"{"+c+"}":c)+l},x={},s=e=>{if("object"==typeof e){let r="";for(let n in e)r+=n+s(e[n]);return r}return e},i=(e,r,n,l,c)=>{var d;let f=s(e),b=x[f]||(x[f]=(e=>{let r=0,n=11;for(;r<e.length;)n=101*n+e.charCodeAt(r++)>>>0;return"go"+n})(f));if(!x[b]){let r=f!==e?e:(e=>{let r,n,l=[{}];for(;r=h.exec(e.replace(g,""));)r[4]?l.shift():r[3]?(n=r[3].replace(y," ").trim(),l.unshift(l[0][n]=l[0][n]||{})):l[0][r[1]]=r[2].replace(y," ").trim();return l[0]})(e);x[b]=o(c?{["@keyframes "+b]:r}:r,n?"":"."+b)}let w=n&&x.g?x.g:null;return n&&(x.g=x[b]),d=x[b],w?r.data=r.data.replace(w,d):-1===r.data.indexOf(d)&&(r.data=l?d+r.data:r.data+d),b},p=(e,r,n)=>e.reduce((e,l,c)=>{let d=r[c];if(d&&d.call){let e=d(n),r=e&&e.props&&e.props.className||/^go/.test(e)&&e;d=r?"."+r:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==d?"":d)},"");function u(e){let r=this||{},n=e.call?e(r.p):e;return i(n.unshift?n.raw?p(n,[].slice.call(arguments,1),r.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(r.p):n),{}):n,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let b,w,k,N=u.bind({k:1});function m(e,r,n,l){o.p=r,b=e,w=n,k=l}function j(e,r){let n=this||{};return function(){let l=arguments;function a(c,d){let f=Object.assign({},c),h=f.className||a.className;n.p=Object.assign({theme:w&&w()},f),n.o=/ *go\d+/.test(h),f.className=u.apply(n,l)+(h?" "+h:""),r&&(f.ref=d);let g=e;return e[0]&&(g=f.as||e,delete f.as),k&&g[0]&&k(f),b(g,f)}return r?r(a):a}}var W=e=>"function"==typeof e,T=(e,r)=>W(e)?e(r):e,C=(l=0,()=>(++l).toString()),dist_b=()=>{if(void 0===c&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");c=!e||e.matches}return c},E=new Map,$=e=>{if(E.has(e))return;let r=setTimeout(()=>{E.delete(e),dist_u({type:4,toastId:e})},1e3);E.set(e,r)},J=e=>{let r=E.get(e);r&&clearTimeout(r)},v=(e,r)=>{switch(r.type){case 0:return{...e,toasts:[r.toast,...e.toasts].slice(0,20)};case 1:return r.toast.id&&J(r.toast.id),{...e,toasts:e.toasts.map(e=>e.id===r.toast.id?{...e,...r.toast}:e)};case 2:let{toast:n}=r;return e.toasts.find(e=>e.id===n.id)?v(e,{type:1,toast:n}):v(e,{type:0,toast:n});case 3:let{toastId:l}=r;return l?$(l):e.toasts.forEach(e=>{$(e.id)}),{...e,toasts:e.toasts.map(e=>e.id===l||void 0===l?{...e,visible:!1}:e)};case 4:return void 0===r.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==r.toastId)};case 5:return{...e,pausedAt:r.time};case 6:let c=r.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+c}))}}},_=[],P={toasts:[],pausedAt:void 0},dist_u=e=>{P=v(P,e),_.forEach(e=>{e(P)})},A={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[r,n]=(0,d.useState)(P);(0,d.useEffect)(()=>(_.push(n),()=>{let e=_.indexOf(n);e>-1&&_.splice(e,1)}),[r]);let l=r.toasts.map(r=>{var n,l;return{...e,...e[r.type],...r,duration:r.duration||(null==(n=e[r.type])?void 0:n.duration)||(null==e?void 0:e.duration)||A[r.type],style:{...e.style,...null==(l=e[r.type])?void 0:l.style,...r.style}}});return{...r,toasts:l}},G=(e,r="blank",n)=>({createdAt:Date.now(),visible:!0,type:r,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(null==n?void 0:n.id)||C()}),dist_h=e=>(r,n)=>{let l=G(r,e,n);return dist_u({type:2,toast:l}),l.id},dist_n=(e,r)=>dist_h("blank")(e,r);dist_n.error=dist_h("error"),dist_n.success=dist_h("success"),dist_n.loading=dist_h("loading"),dist_n.custom=dist_h("custom"),dist_n.dismiss=e=>{dist_u({type:3,toastId:e})},dist_n.remove=e=>dist_u({type:4,toastId:e}),dist_n.promise=(e,r,n)=>{let l=dist_n.loading(r.loading,{...n,...null==n?void 0:n.loading});return e.then(e=>(dist_n.success(T(r.success,e),{id:l,...n,...null==n?void 0:n.success}),e)).catch(e=>{dist_n.error(T(r.error,e),{id:l,...n,...null==n?void 0:n.error})}),e};var Z=(e,r)=>{dist_u({type:1,toast:{id:e,height:r}})},ee=()=>{dist_u({type:5,time:Date.now()})},D=e=>{let{toasts:r,pausedAt:n}=I(e);(0,d.useEffect)(()=>{if(n)return;let e=Date.now(),l=r.map(r=>{if(r.duration===1/0)return;let n=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(n<0){r.visible&&dist_n.dismiss(r.id);return}return setTimeout(()=>dist_n.dismiss(r.id),n)});return()=>{l.forEach(e=>e&&clearTimeout(e))}},[r,n]);let l=(0,d.useCallback)(()=>{n&&dist_u({type:6,time:Date.now()})},[n]),c=(0,d.useCallback)((e,n)=>{let{reverseOrder:l=!1,gutter:c=8,defaultPosition:d}=n||{},f=r.filter(r=>(r.position||d)===(e.position||d)&&r.height),h=f.findIndex(r=>r.id===e.id),g=f.filter((e,r)=>r<h&&e.visible).length;return f.filter(e=>e.visible).slice(...l?[g+1]:[0,g]).reduce((e,r)=>e+(r.height||0)+c,0)},[r]);return{toasts:r,handlers:{updateHeight:Z,startPause:ee,endPause:l,calculateOffset:c}}},S=N`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,O=N`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,R=N`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,z=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${S} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${O} 0.15s ease-out forwards;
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
    animation: ${R} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,F=N`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,B=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${F} 1s linear infinite;
`,U=N`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,H=N`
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
}`,q=j("div")`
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
`,L=j("div")`
  position: absolute;
`,V=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Y=N`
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
`,M=({toast:e})=>{let{icon:r,type:n,iconTheme:l}=e;return void 0!==r?"string"==typeof r?d.createElement(K,null,r):r:"blank"===n?null:d.createElement(V,null,d.createElement(B,{...l}),"loading"!==n&&d.createElement(L,null,"error"===n?d.createElement(z,{...l}):d.createElement(q,{...l})))},ye=e=>`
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
`,Ae=(e,r)=>{let n=e.includes("top")?1:-1,[l,c]=dist_b()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ye(n),ge(n)];return{animation:r?`${N(l)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${N(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},et=d.memo(({toast:e,position:r,style:n,children:l})=>{let c=e.height?Ae(e.position||r||"top-center",e.visible):{opacity:0},f=d.createElement(M,{toast:e}),h=d.createElement(X,{...e.ariaProps},T(e.message,e));return d.createElement(Q,{className:e.className,style:{...c,...n,...e.style}},"function"==typeof l?l({icon:f,message:h}):d.createElement(d.Fragment,null,f,h))});m(d.createElement);var Ee=({id:e,className:r,style:n,onHeightUpdate:l,children:c})=>{let f=d.useCallback(r=>{if(r){let i=()=>{l(e,r.getBoundingClientRect().height)};i(),new MutationObserver(i).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,l]);return d.createElement("div",{ref:f,className:r,style:n},c)},Re=(e,r)=>{let n=e.includes("top"),l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:dist_b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...n?{top:0}:{bottom:0},...l}},er=u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ie=({reverseOrder:e,position:r="top-center",toastOptions:n,gutter:l,children:c,containerStyle:f,containerClassName:h})=>{let{toasts:g,handlers:y}=D(n);return d.createElement("div",{style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...f},className:h,onMouseEnter:y.startPause,onMouseLeave:y.endPause},g.map(n=>{let f=n.position||r,h=Re(f,y.calculateOffset(n,{reverseOrder:e,gutter:l,defaultPosition:r}));return d.createElement(Ee,{id:n.id,key:n.id,onHeightUpdate:y.updateHeight,className:n.visible?er:"",style:h},"custom"===n.type?T(n.message,n):c?c(n):d.createElement(et,{toast:n,position:f}))}))},ea=dist_n}},function(e){e.O(0,[221,971,472,744],function(){return e(e.s=3016)}),_N_E=e.O()}]);