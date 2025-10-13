import './styles/main.scss'
import logo from './assets/logo.svg'
// import { setupCounter } from './js/counter.js'
import Button from './components/Button/Button.js';
import img from './assets/img/img-1.webp'

document.querySelector('#app').innerHTML = `
  <header class="dark-bg">
    <div class="header">
      <a href="#">
        <img src="${logo}" alt="logo" />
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
  <main>
    <section class="dark-bg">
      <div class=" section hero">
        <aside class="rotate">
          <span>2025</span>
          <div></div>
          <span>Best Photographer by MAX</span>
        </aside>
        <button class="scroll">
          <span>
            Scroll down
          </span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M19 12L12 19L5 12" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
    <section class="about">

    </section>
    <section class="portfolio dark-bg">

    </section>
    <section class="price">

    </section>
    <section class="faq dark-bg">

    </section>
    <section class="test">
      <div class="section">
        ${Button('Закрыть')}
      </div>
    </section>
  </main>

`
// setupCounter(document.querySelector('#counter'))
