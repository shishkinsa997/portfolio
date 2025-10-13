import './styles/main.scss'
import logo from './assets/logo.svg'
import Button from './components/Button/Button.js';
import img from './assets/img/img-1.webp'
import { getImage } from './js/images.js';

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
      <div class="section hero">
        <aside class="rotate">
          <span>2025</span>
          <div></div>
          <span>Best Photographer by MAX</span>
        </aside>
        <div class="hero-column-1">
          <div class="hero-text-wrapper">
            <div class="hero-counters">
              <div class="hero-counter">
                <span class="hero-counter-num">
                  487
                </span>
                <span class="hero-counter-text">
                  Photo sessions
                </span>
              </div>
              <div class="hero-counter">
                <span class="hero-counter-num">
                  356
                </span>
                <span class="hero-counter-text">
                  Satisfied clients
                </span>
              </div>
            </div>
            <h1 class="h1">
              Professional photographer
            </h1>
            <p class="subtext">
              Capture the Moment. Tell Your Story.
            </p>
          </div>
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
        <div class="hero-column-2">
          <img src="${getImage('img-10')}" alt="">
        </div>
        <div class="hero-column-3">
          <img src="${getImage('img-11')}" alt="">
          <div></div>
          <p class="greeting">
            <span>Hi! I’m Vera, a photographer.</span>
            <span>For me, photography is more</span>
            <span>than just an image.</span>
          </p>
        </div>
      </div>
    </section>
    <section>
      <div class="section about">
        <div class="about-column">
          <img src="${getImage('img-photographer-1')}" alt="">
          <header>
            <h2 class="h2">about me</h2>
            <p>Hi! I’m Vera, a photographer with 5 years of experience. For
              me, photography is more than just an image. It’s a way to
              feel the moment, capture the atmosphere, and freeze time. I
              work with people, stories, and emotions.</p>
          </header>
        </div>
        <div class="about-column">
          <p>I shoot all across Europe. I love natural light, genuine
            emotions, and beautiful details. Each shot is a small piece
            of art. My goal is to create timeless images that tell your
            unique story.
          </p>
          <img src="${getImage('img-photographer-2')}" alt="">
        </div>
        <div class="about-column">
          <img src="${getImage('img-photographer-3')}" alt="">
          <p>Seeing with heart. Shooting with soul.</p>
        </div>
      </div>
    </section>
    <section class="dark-bg">
      <div class="section portfolio">
        <header>
          <h2 class="h2">my portfolio</h2>
          <p>
            <span>Every shoot is a story. Here you’ll find portraits,</span>
            <span>love stories, family sessions, and more.</span>
          </p>
        </header>
      </div>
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
