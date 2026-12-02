import{j as e}from"./vendor-ui-DDtPZxmE.js";import{r as o}from"./vendor-react-Cgd0rnVn.js";import{b as l}from"./index-C0y9SMaA.js";function b({proxy:a}){const[s,t]=o.useState(!1);return s?e.jsx("span",{className:"eb-wordmark",children:a.name}):e.jsx("img",{src:a.logo,alt:a.name,className:a.logoIcon?"eb-proxy-icon":"eb-proxy-logo",onError:()=>t(!0)})}function m({proxy:a,title:s,art:t,status:i,error:r}){const n=a?.accent??"#3b82f6";return e.jsxs("div",{className:"eb-page",children:[e.jsx(d,{accent:n,bg:a?.bg,glow:a?.glow}),e.jsxs("div",{className:"eb-center",children:[a&&e.jsxs("div",{className:"eb-brand",children:[e.jsx("img",{src:l,alt:"Astra",className:"eb-astra-logo"}),a.soloBrand?e.jsx("span",{className:"eb-wordmark",children:"Astra"}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"eb-x",children:"×"}),e.jsx(b,{proxy:a})]})]}),t&&!r&&e.jsx("img",{src:t,alt:"",className:"eb-art"}),r?e.jsx("p",{className:"eb-error",children:r}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"eb-title",children:s??"Loading"}),e.jsx("div",{className:"eb-bar",children:e.jsx("div",{className:"eb-bar-fill"})}),e.jsx("p",{className:"eb-status",children:i})]})]})]})}function d({accent:a,bg:s,glow:t}){const i=s??"var(--astra-bg, #05070d)",r=t?`radial-gradient(ellipse 90% 60% at 50% 110%, ${t}55 0%, transparent 70%),`:"";return e.jsx("style",{children:`
      /* Absolute against the shell's own relative full-height wrapper.
         Not fixed: a transformed ancestor becomes the containing block for
         fixed children too, so this would collapse to its content height.
         Not static either — the app shell sizes its container to content, so
         a percentage height would have nothing to resolve against. Embed
         routes also skip the page transition (see App.tsx) so no transform
         ever lands on an ancestor. */
      .eb-page {
        position: absolute; inset: 0;
        display: flex; align-items: center; justify-content: center;
        padding: 24px; overflow: hidden;
        background:
          radial-gradient(ellipse at 50% 0%, ${a}22 0%, rgba(5,7,13,0) 60%),
          ${r}
          ${i};
      }
      .eb-center {
        display: flex; flex-direction: column; align-items: center;
        width: 100%; max-width: 380px; text-align: center;
      }
      .eb-brand {
        display: flex; align-items: center; justify-content: center; gap: 14px;
        margin-bottom: 30px;
        animation: eb-rise 0.6s cubic-bezier(0.16,1,0.3,1) both;
      }
      .eb-astra-logo {
        width: 40px; height: 40px; object-fit: contain; border-radius: 9px;
        filter: drop-shadow(0 0 14px ${a}66);
        animation: eb-pulse 2.6s ease-in-out infinite;
      }
      /* Height-driven with auto width: partner logos vary in aspect (Velara's
         is ~3.75:1), and a fixed square box would letterbox a wide one down to
         nothing. */
      .eb-proxy-logo {
        height: 30px; width: auto; max-width: 150px; object-fit: contain;
        filter: drop-shadow(0 0 12px ${a}55);
      }
      .eb-proxy-icon {
        width: 40px; height: 40px; object-fit: cover; border-radius: 50%;
      }
      .eb-wordmark {
        font-family: 'DM Sans', sans-serif; font-size: 19px; font-weight: 600;
        letter-spacing: -0.02em; color: #fff;
      }
      .eb-x {
        font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 400;
        color: rgba(255,255,255,0.32);
      }
      .eb-art {
        width: 104px; height: 104px; margin-bottom: 18px;
        object-fit: cover; border-radius: 22px;
        box-shadow: 0 14px 40px rgba(0,0,0,0.5), 0 0 34px ${a}33;
        animation: eb-rise 0.6s 0.03s cubic-bezier(0.16,1,0.3,1) both;
      }
      .eb-title {
        margin: 0 0 18px; font-family: 'DM Sans', sans-serif;
        font-size: 20px; font-weight: 600; letter-spacing: -0.02em; color: #fafafa;
        animation: eb-rise 0.6s 0.06s cubic-bezier(0.16,1,0.3,1) both;
      }
      .eb-bar {
        width: 100%; height: 3px; border-radius: 2px; overflow: hidden;
        background: rgba(255,255,255,0.08);
      }
      .eb-bar-fill {
        width: 40%; height: 100%; border-radius: 2px;
        background: linear-gradient(90deg, transparent, ${a}, transparent);
        animation: eb-sweep 1.5s ease-in-out infinite;
      }
      .eb-status {
        margin: 14px 0 0; font-family: 'Inter', sans-serif;
        font-size: 13.5px; color: rgba(255,255,255,0.5);
      }
      .eb-error {
        margin: 0; font-family: 'Inter', sans-serif; font-size: 14px;
        line-height: 1.6; color: rgba(255,150,145,0.98);
      }
      @keyframes eb-rise {
        from { opacity: 0; transform: translateY(9px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes eb-pulse {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 0 14px ${a}66); }
        50% { transform: scale(1.06); filter: drop-shadow(0 0 22px ${a}aa); }
      }
      @keyframes eb-sweep {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(320%); }
      }
      @media (prefers-reduced-motion: reduce) {
        .eb-astra-logo, .eb-bar-fill, .eb-brand, .eb-title, .eb-art { animation: none; }
        .eb-bar-fill { width: 100%; }
      }
    `})}export{m as E};
