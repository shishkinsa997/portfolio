import './styles/main.scss'
import logo from './assets/logo.svg'
import { setupCounter } from './js/counter.js'
import Button from './components/Button/Button.js';
import img from './assets/img/img-1.webp'

document.querySelector('#app').innerHTML = `
  ${Button('Отправить')}
  ${Button('Закрыть')}
  ${Button('Отправить')}
  <img src="${logo}" alt="logo" />
`

setupCounter(document.querySelector('#counter'))
