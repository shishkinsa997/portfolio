(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function c(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(e){if(e.ep)return;e.ep=!0;const o=c(e);fetch(e.href,o)}})();const a="/shishkinsa997-JSFE2025Q3/portfolio/assets/logo.CwE4TmFT.svg",f="_root_eloib_382",u="_label_eloib_393",n={root:f,label:u},s=(l="Click")=>`
  <button class="${n.root}">
    <span class="${n.label}">${l}</span>
  </button>
`;document.querySelector("#app").innerHTML=`
  <header>
    <div class="header">
      <a href="#">
        <img src="${a}" alt="logo" />
      </a>
      <nav>
        <ul class="menu">
          <li><a href="#">about me</a></li>
          <li><a href="#">portfolio</a></li>
          <li><a href="#">price</a></li>
          <li><a href="#">faq</a></li>
          <li><a href="#">contacts</a></li>
        </ul>
      </nav>
    </div>
  </header>
  ${s("HGFHJgfgGG")}
  ${s("Закрыть")}
  ${s("Отправить")}
  <img src="${a}" alt="logo" />
`;
