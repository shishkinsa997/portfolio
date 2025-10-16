import styles from './Button.module.scss'

export default (label = 'Click', type = 'book-btn') => `
  <button class="${styles.root} ${type}">
    <span class="${styles.label}">${label}</span>
  </button>
`