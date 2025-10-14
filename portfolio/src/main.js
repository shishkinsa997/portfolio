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
          <li><a href="#about">about me</a></li>
          <li><a href="#portfolio">portfolio</a></li>
          <li><a href="#price">price</a></li>
          <li><a href="#faq">faq</a></li>
          <li><a href="#contacts">contacts</a></li>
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
    <section id="about">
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
    <section id="portfolio" class="dark-bg">
      <div class="section portfolio">
        <header>
          <h2 class="h2">my portfolio</h2>
          <p>
            <span>Every shoot is a story. Here you’ll find portraits,</span>
            <span>love stories, family sessions, and more.</span>
          </p>
        </header>
        <div class="slider">

        </div>
      </div>
    </section>
    <section id="price">
      <div class="section price">
        <header>
          <h2 class="h2">Packages & Pricing</h2>
          <p>Choose the package that suits your story. All options are customizable to your needs.</p>
        </header>
        <div class="packages">
          <article class="package">
            <header class=package-header>
              <h3 class="h3">mini</h3>
              <ul class="package-list">
                <li>Up to 1 hour of shooting</li>
                <li>1 outfit / 1 location</li>
                <li>20 edited photos</li>
                <li>Online gallery</li>
                <li>Delivery within 7 days</li>
              </ul>
              <span class="package-price">€150</span>
            </header>
            <footer class="package-footer">
              <span><i>For short sessions and quick results</i></span>
              ${Button('book now')}
            </footer>
          </article>
          <article class="package">
            <header class=package-header>
              <h3 class="h3">classic</h3>
              <ul class="package-list">
                <li>Up to 2 hours of shooting</li>
                <li>2 outfits / 2 locations</li>
                <li>40+ edited photos</li>
                <li>Online gallery</li>
                <li>Pre-shoot consultation</li>
                <li>Posing guidance</li>
                <li>Delivery within 10 days</li>
              </ul>
              <span class="package-price">€280</span>
            </header>
            <footer class="package-footer">
              <span><i>Perfect for couples, portraits, or lifestyle</i></span>
              ${Button('book now')}
            </footer>
          </article>
          <article class="package">
            <header class=package-header>
              <h3 class="h3">story</h3>
              <ul class="package-list">
                <li>Up to 4 hours of shooting</li>
                <li>3–4 outfits and locations</li>
                <li>80+ edited photos</li>
                <li>Online gallery + backup link</li>
                <li>Custom route planning</li>
                <li>Moodboard and styling help</li>
                <li>Includes breaks and travel time</li>
                <li>Delivery within 14 days</li>
              </ul>
              <span class="package-price">€450</span>
            </header>
            <footer class="package-footer">
              <span><i>For when you want to capture everything</i></span>
              ${Button('book now')}
            </footer>
          </article>
          <article class="package">
            <header class=package-header>
              <h3 class="h3">wedding</h3>
              <ul class="package-list">
                <li>Up to 8 hours of shooting</li>
                <li>All key moments covered</li>
                <li>250+ artistically edited photos</li>
                <li>Custom timeline planning</li>
                <li>Online gallery + USB drive</li>
                <li>Delivery within 21 days</li>
                <li>Extras: photo album, prints</li>
                <li>Optional second-day shoot</li>
              </ul>
              <span class="package-price">€900</span>
            </header>
            <footer class="package-footer">
              <span><i>Full-day or partial wedding coverage</i></span>
              ${Button('book now')}
            </footer>
          </article>
        </div>
      </div>
    </section>
    <section id="faq" class="dark-bg">
      <div class="section faq">
        <header>
          <h2 class="h2">Frequently Asked Questions</h2>
          <p>Everything You Wanted to Ask (and a Bit More)</p>
        </header>
      </div>
    </section>
    <footer>

    </footer>
  </main>

`
// setupCounter(document.querySelector('#counter'))
