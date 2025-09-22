import './styles/main.scss'
import logo from './assets/logo.svg'
// import { setupCounter } from './js/counter.js'
import Button from './components/Button/Button.js';
import img from './assets/img/img-1.webp'

document.querySelector('#app').innerHTML = `
  <header>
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
  ${Button('HGFHJgfgGG')}
  ${Button('Закрыть')}
  ${Button('Отправить')}
  <img src="${logo}" alt="logo" />
`
// setupCounter(document.querySelector('#counter'))
