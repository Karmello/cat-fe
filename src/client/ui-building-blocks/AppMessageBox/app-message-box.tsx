import { ReactNode } from 'react'

import AppParagraph from '../AppParagraph/app-paragraph'

import styles from './app-message-box.module.scss'

type AppMessageBoxProps = {
  text: string
  imgNode?: ReactNode
}

const AppMessageBox = (props: AppMessageBoxProps) => {
  const { text, imgNode = null } = props

  return (
    <div className={styles.appMessageBox}>
      {imgNode && <div className={styles.imgNode}>{imgNode}</div>}
      <div>
        <AppParagraph text={text} size="small" />
      </div>
    </div>
  )
}

export default AppMessageBox
