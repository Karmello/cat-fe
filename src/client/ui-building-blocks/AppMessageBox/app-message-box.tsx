import { ReactNode } from 'react'

import { Size } from '../types'
import AppParagraph from '../AppParagraph/app-paragraph'

import styles from './app-message-box.module.scss'

type AppMessageBoxProps = {
  text: string
  size?: Size
  imgNode?: ReactNode
}

const AppMessageBox = (props: AppMessageBoxProps) => {
  const { text, size = 'medium', imgNode = null } = props

  return (
    <div className={styles.appMessageBox}>
      {imgNode && <div className={styles.imgNode}>{imgNode}</div>}
      <div>
        <AppParagraph text={text} size={size} />
      </div>
    </div>
  )
}

export default AppMessageBox
