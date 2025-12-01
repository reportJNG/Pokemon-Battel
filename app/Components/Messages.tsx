import styles from './Messages.module.css';

interface messagesprops {
  txt: string
}

export default function Messages({ txt }: messagesprops) {
  return (
    <div className={styles.container}>
      <h5 className={styles.text}>{txt}</h5>
      <div className={styles.timerBar}></div>
    </div>
  )
}
