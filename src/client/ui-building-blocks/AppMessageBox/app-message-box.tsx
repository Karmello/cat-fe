import styles from './app-message-box.module.scss'

import AppParagraph from '../AppParagraph/app-paragraph'

type AppMessageBoxProps = {
  text: string
}

const AppMessageBox = (props: AppMessageBoxProps) => {
  const { text } = props

  return (
    <div className={styles.appMessageBox}>
      <AppParagraph text={text} size="small" />
    </div>
  )
}

export default AppMessageBox
