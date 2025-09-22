(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const u="/shishkinsa997-JSFE2025Q3/portfolio/assets/logo.CwE4TmFT.svg";function a(r){let o=0;const s=n=>{o=n,r.innerHTML=`count is ${o}`};r.addEventListener("click",()=>s(o+1)),s(0)}const f="_root_1mnit_1",d="_label_1mnit_8",l={root:f,label:d},i=(r="Click")=>`
  <button class="${l.root}">
    <span class="${l.label}">${r}</span>
  </button>
`;document.querySelector("#app").innerHTML=`
  ${i("Отправить")}
  ${i("Закрыть")}
  ${i("Отправить")}
  <img src="${u}" alt="logo" />
`;a(document.querySelector("#counter"));
