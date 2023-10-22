import { ReactNode } from 'react'

import { Size } from '../types'
import AppParagraph from '../AppParagraph/app-paragraph'

import styles from './app-message-box.module.scss'
import AppDivider from '../AppDivider/app-divider'

type AppMessageBoxProps = {
  headerNode?: ReactNode
  paragraphs: string[]
  size?: Size
  imgNode?: ReactNode
}

const AppMessageBox = (props: AppMessageBoxProps) => {
  const { headerNode = null, paragraphs, size = 'medium', imgNode = null } = props

  return (
    <div className={styles.appMessageBox}>
      {imgNode && <div className={styles.imgNode}>{imgNode}</div>}
      <div>
        {headerNode && (
          <>
            {headerNode}
            <AppDivider size="small" />
          </>
        )}
        {paragraphs.map((p, i) => (
          <>
            <AppParagraph key={i} text={p} size={size} />
            <AppDivider size="extra_small" />
          </>
        ))}
      </div>
    </div>
  )
}

export default AppMessageBox
