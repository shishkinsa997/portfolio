import './styles/main.scss'
import './styles/media.scss'
import logo from './assets/logo.svg'
import Button from './components/Button/Button.js';
import { getImage } from './js/images.js';
import { setupAccordion } from  './js/accordion.js';
import { setupPackagesHover } from  './js/packages_hover';
import { setupSlider } from  './js/slider';
import { setupForm } from  './js/form';
import { scrollDown } from  './js/scroll.js';
import { burgerMenu } from  './js/burger.js';

document.querySelector('#app').innerHTML = `
  <header class="dark-bg">
    <div class="header">
      <a href="#">
        <img src="${logo}" alt="logo" />
      </a>
      <nav>
        <input id="burger-toggle" type="checkbox">
        <label for="burger-toggle">
          <span></span>
        </label>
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
      <div class="portfolio">
        <header>
          <h2 class="h2">my portfolio</h2>
          <p>
            Every shoot is a story. Here you’ll find portraits,
            love stories, family sessions, and more.
          </p>
        </header>
      </div>
      <div class="slider-container">
        <div class="slider">
          <div class="slider-hover slider-hover-left"></div>
          <div class="slider-wrapper">
            <div class="slides">
              <div class="slide l">
                <img src="${getImage('img-15')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-4')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-6')}" alt="">
              </div>
              <div class="slide s">
                <img src="${getImage('img-13')}" alt="">
              </div>
              <!-- start -->
              <div class="slide l">
                <img src="${getImage('img-14')}" alt="">
              </div>
              <div class="slide s">
                <img src="${getImage('img-21')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-22')}" alt="">
              </div>
              <div class="slide l">
                <img src="${getImage('img-20')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-17')}" alt="">
              </div>
              <div class="slide s">
                <img src="${getImage('img-1')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-2')}" alt="">
              </div>
              <div class="slide l">
                <img src="${getImage('img-5')}" alt="">
              </div>
              <div class="slide s">
                <img src="${getImage('img-7')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-8')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-9')}" alt="">
              </div>
              <div class="slide l">
                <img src="${getImage('img-12')}" alt="">
              </div>
              <!-- end -->
              <div class="slide s">
                <img src="${getImage('img-3')}" alt="">
              </div>
              <div class="slide l">
                <img src="${getImage('img-16')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-18')}" alt="">
              </div>
              <div class="slide m">
                <img src="${getImage('img-19')}" alt="">
              </div>
            </div>
          </div>
          <div class="slider-hover slider-hover-right"></div>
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
        <div class="accordion">
          <details class="faq-question" open="true">
            <summary class="faq-summary">
              <span class="faq-head">How do I book a shoot?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">Super simple – just message me through any convenient platform (Instagram, Telegram,
              WhatsApp, or the contact form on this site). We’ll discuss your preferred date, city, and
              session type. Once confirmed, I’ll reserve the date for you and send over preparation tips.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">Can I choose the location myself?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">Absolutely! If there’s a special place you love or have in mind — I’m happy to shoot there. If you’re unsure, I can suggest beautiful spots with great lighting and atmosphere, tailored to your vision and mood.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">How long does the shoot take?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">That depends on the package you choose. On average, sessions last from 1 to 4 hours. We’ll plan the pace and type of shoot together — from relaxed city strolls and love stories to more dynamic or editorial sessions.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">When will I receive the photos?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">You’ll receive your edited photos within 7–14 days. For event and wedding sessions — up to 30 days. I deliver them in a stylish online gallery, where you can download them in full quality or easily share with friends and family.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">Will you help me pose?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">Definitely! I’ll guide you gently throughout the session — where to look, how to move, how to relax. The goal is to make you feel comfortable and natural. My approach is relaxed, and I’ll never force awkward poses. The result? Real, expressive, and beautiful photos.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">What should I wear?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">After booking, I’ll send you a style guide with suggestions for colors, textures, and combinations. The most important thing is that you feel confident in your outfit. I’m also happy to help you coordinate looks or plan something cohesive for couples or groups.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">Do you retouch the photos?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">Yes, all photos are color-corrected and lightly retouched. My editing style is clean and natural — no overdone filters or fake skin. Just you, at your best. Extra retouching is available upon request.</p>
          </details>
          <details class="faq-question">
            <summary class="faq-summary">
              <span class="faq-head">Can I get the raw files?</span>
              <span class="faq-icon"></span>
            </summary>
            <p class="faq-text">I don’t deliver RAW files. My work includes not only shooting, but also careful selection and editing to create a complete and polished result. You’ll receive only the best images, ready for printing, sharing, or publishing.</p>
          </details>
        </div>
      </div>
    </section>
    <section id="form">
      <div class="section form-container">
        <p class="form-head">Like my portfolio? Sign up for a shoot!</p>
        <form class="form-content">
          <input class="form-input type="text" name="name" placeholder="your name" autocomplete="name">
          <input class="form-input" type="tel" name="tel" placeholder="your phone" autocomplete="tel" value="+1">
          ${Button('book now', 'submit-btn')}
        </form>
      </div>
      <div id="overlay" class="overlay form-wrapper">
        <div class="form-container">
          <span id="overlay-close" class="overlay-close"></span>
          <p class="form-head">Like my portfolio? Sign up for a shoot!</p>
          <form class="form-content">
            <input class="form-input type="text" name="name" placeholder="your name" autocomplete="name">
            <input class="form-input" type="tel" name="tel" placeholder="your phone" autocomplete="tel" value="+1">
            ${Button('book now', 'submit-btn')}
          </form>
        </div>
      </div>
    </section>
    <footer class="dark-bg" id="contacts">
      <div class="section footer">
        <address class="socials">
          <a class="socials-link" href=""><span>instagram</span></a>
          <a class="socials-link" href=""><span>telegram</span></a>
          <a class="socials-link" href=""><span>whatsapp</span></a>
          <a class="socials-link" href=""><span>europe</span></a>
          <a class="socials-link" href=""><span>+1 234 9843572</span></a>
        </address>
      </div>
    </footer>
  </main>

`
setupAccordion();
setupPackagesHover();
setupSlider();
setupForm();
scrollDown();
burgerMenu();
