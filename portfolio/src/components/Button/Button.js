import styles from './Button.module.scss'

export default (label = 'Click') => `
  <button class="${styles.root}">
    <span class="${styles.label}" type="submit">${label}</span>
  </button>
`