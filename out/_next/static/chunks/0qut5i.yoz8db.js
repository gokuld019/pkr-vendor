(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,75254,e=>{"use strict";var t=e.i(71645);let o=(...e)=>e.filter((e,t,o)=>!!e&&""!==e.trim()&&o.indexOf(e)===t).join(" ").trim(),r=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,o)=>o?o.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)};var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let n=(0,t.createContext)({}),a=(0,t.forwardRef)(({color:e,size:r,strokeWidth:a,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...p},m)=>{let{size:g=24,strokeWidth:f=2,absoluteStrokeWidth:u=!1,color:h="currentColor",className:x=""}=(0,t.useContext)(n)??{},b=s??u?24*Number(a??f)/Number(r??g):a??f;return(0,t.createElement)("svg",{ref:m,...i,width:r??g??i.width,height:r??g??i.height,stroke:e??h,strokeWidth:b,className:o("lucide",x,l),...!c&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0;return!1})(p)&&{"aria-hidden":"true"},...p},[...d.map(([e,o])=>(0,t.createElement)(e,o)),...Array.isArray(c)?c:[c]])});e.s(["default",0,(e,i)=>{let n=(0,t.forwardRef)(({className:n,...s},l)=>(0,t.createElement)(a,{ref:l,iconNode:i,className:o(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,n),...s}));return n.displayName=r(e),n}],75254)},18566,(e,t,o)=>{t.exports=e.r(76562)},86536,e=>{"use strict";let t=(0,e.i(75254).default)("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);e.s(["Eye",0,t],86536)},77705,e=>{"use strict";let t=(0,e.i(75254).default)("eye-off",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);e.s(["EyeOff",0,t],77705)},76359,e=>{"use strict";var t=e.i(43476),o=e.i(71645),r=e.i(18566),i=e.i(86536),n=e.i(77705),a=e.i(84949);e.s(["default",0,function(){let e=(0,r.useRouter)(),{state:s,login:l}=(0,a.useApp)(),[c,d]=(0,o.useState)(""),[p,m]=(0,o.useState)(""),[g,f]=(0,o.useState)(!1),[u,h]=(0,o.useState)(""),[x,b]=(0,o.useState)(!1);(0,o.useEffect)(()=>{(localStorage.getItem("zetsap_token")||s.user)&&e.replace("/dashboard/home")},[]);let y=async()=>{let t=c.replace(/\D/g,"");if(!t||t.length<8)return void h("Enter a valid mobile number");if(!p.trim())return void h("Enter your password");h(""),b(!0);try{let o=await fetch("https://vendorbackend.pkrestates.com/api/login",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({mobile:t,password:p})}),r=await o.json();if(!o.ok){h(r.message||"Invalid mobile number or password."),b(!1);return}localStorage.setItem("zetsap_token",r.access_token),localStorage.setItem("zetsap_user",JSON.stringify(r.user)),localStorage.setItem("zetsap_company",JSON.stringify(r.company)),localStorage.setItem("zetsap_role",JSON.stringify(r.role)),l({mobile:t,username:r.user?.email||t,name:r.user?.name,email:r.user?.email,role:r.role,token:r.access_token,user:r.user,company:r.company}),e.replace("/dashboard/home")}catch(e){h("Network error. Please try again."),b(!1)}};return(0,t.jsxs)("div",{className:"login-page-wrap",children:[(0,t.jsx)("div",{className:"login-left",children:(0,t.jsxs)("div",{className:"left-content",children:[(0,t.jsx)("img",{src:"/login-illustration.png",alt:"Invoice Illustration",style:{width:"100%",maxWidth:420,objectFit:"contain",borderRadius:16,mixBlendMode:"multiply"},onError:e=>e.currentTarget.style.display="none"}),(0,t.jsxs)("div",{style:{marginTop:24},children:[(0,t.jsx)("h2",{style:{fontWeight:800,fontSize:26,color:"#0B2B5B",marginBottom:10},children:"Create Invoices in 10 Seconds"}),(0,t.jsx)("p",{style:{color:"#6b7280",fontSize:14,lineHeight:1.8,maxWidth:360,margin:"0 auto"},children:"Generate professional GST invoices, manage expenses, track customers — all in one place. Trusted by 20 Lakh+ businesses."})]})]})}),(0,t.jsx)("div",{className:"login-right",children:(0,t.jsxs)("div",{className:"login-form-card",children:[(0,t.jsx)("div",{className:"logo-wrapper",children:(0,t.jsx)("img",{src:"/pkr-logo.png",alt:"Zetsap Logo",className:"form-logo",onError:e=>e.currentTarget.style.display="none"})}),(0,t.jsx)("h2",{className:"login-title",children:"Welcome back!"}),(0,t.jsx)("p",{className:"login-sub",children:"Sign in with your mobile number and password"}),(0,t.jsxs)("div",{style:{marginBottom:20},children:[(0,t.jsx)("label",{className:"form-label",children:"MOBILE NUMBER"}),(0,t.jsx)("input",{className:"form-input",placeholder:"10-digit mobile number",type:"tel",value:c,onChange:e=>{d(e.target.value.replace(/\D/g,"").slice(0,15)),h("")},onKeyDown:e=>"Enter"===e.key&&y(),autoFocus:!0,inputMode:"numeric"})]}),(0,t.jsxs)("div",{style:{marginBottom:24},children:[(0,t.jsx)("label",{className:"form-label",children:"PASSWORD"}),(0,t.jsxs)("div",{style:{position:"relative"},children:[(0,t.jsx)("input",{className:"form-input",style:{paddingRight:44,letterSpacing:p?"2px":"normal"},type:g?"text":"password",placeholder:"Your password",value:p,onChange:e=>{m(e.target.value),h("")},onKeyDown:e=>"Enter"===e.key&&y()}),(0,t.jsx)("button",{type:"button",onClick:()=>f(e=>!e),style:{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#9ca3af",display:"flex",padding:0},children:g?(0,t.jsx)(n.EyeOff,{size:18}):(0,t.jsx)(i.Eye,{size:18})})]}),u&&(0,t.jsx)("p",{style:{color:"#dc2626",fontSize:12,marginTop:6,lineHeight:1.4},children:u})]}),(0,t.jsx)("button",{onClick:y,disabled:x,style:{width:"100%",padding:"14px",background:"#0B2B5B",border:"none",borderRadius:8,color:"#fff",fontSize:15,fontWeight:700,cursor:x?"not-allowed":"pointer",fontFamily:"Inter,sans-serif",display:"flex",alignItems:"center",justifyContent:"center",gap:8,opacity:x?.75:1,transition:"all 0.15s"},children:x?(0,t.jsx)("span",{style:{width:18,height:18,border:"2px solid rgba(255,255,255,0.35)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite"}}):"Sign In →"}),(0,t.jsxs)("p",{style:{textAlign:"center",marginTop:24,fontSize:13.5,color:"#6b7280"},children:["New here?"," ",(0,t.jsx)("button",{onClick:()=>e.push("/"),style:{background:"none",border:"none",color:"#0B2B5B",fontWeight:700,cursor:"pointer",fontFamily:"Inter,sans-serif",fontSize:13.5,textDecoration:"underline"},children:"Register"})]})]})}),(0,t.jsx)("style",{children:`
        @keyframes spin { to { transform: rotate(360deg); } }

        * { box-sizing: border-box; }
        
        .login-page-wrap { 
          min-height: 100vh; 
          display: flex; 
          background: #ffffff; 
          margin: 0;
          padding: 0;
        }
        
        .login-left {
          flex: 1; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          padding: 48px 32px; 
          background: #fafbfc;
        }

        .left-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          max-width: 480px;
        }
        
        .login-right {
          display: flex; 
          align-items: center; 
          justify-content: center;
          padding: 40px; 
          flex: 0 0 500px; 
          background: #f4f7fb; 
          box-shadow: -1px 0 0 #e2e8f0; 
        }
        
        .login-form-card { 
          width: 100%; 
          max-width: 380px; 
        }

        .logo-wrapper {
          margin-bottom: 24px;
        }

        .form-logo {
          height: 60px;
          object-fit: contain;
        }
        
        .login-title { 
          font-weight: 800; 
          font-size: 28px; 
          color: #111827; 
          margin-bottom: 8px; 
          letter-spacing: -0.5px;
        }
        
        .login-sub { 
          color: #6b7280; 
          font-size: 14px; 
          margin-bottom: 32px; 
          line-height: 1.5; 
        }
        
        .form-label {
          font-size: 11px; 
          font-weight: 700; 
          color: #374151;
          display: block; 
          margin-bottom: 8px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        
        .form-input {
          width: 100%; 
          padding: 12px 14px; 
          border: 1.5px solid #d1d5db;
          border-radius: 6px; 
          font-size: 14px; 
          font-family: Inter,sans-serif;
          outline: none; 
          background: #fff;
          transition: border-color 0.2s;
        }
        
        .form-input:focus { 
          border-color: #0B2B5B; 
          box-shadow: 0 0 0 3px rgba(11, 43, 91, 0.1); 
        }

        /* Mobile view */
        @media (max-width: 900px) {
          .login-left { display: none !important; }
          .login-right { 
            flex: 1 !important; 
            box-shadow: none !important; 
            max-width: 100% !important; 
            padding: 24px !important;
          }
          .login-page-wrap { background: #f4f7fb; }
        }
        @media (max-width: 480px) {
          .login-title { font-size: 24px !important; }
          .login-sub { font-size: 13px !important; }
        }
      `})]})}])}]);