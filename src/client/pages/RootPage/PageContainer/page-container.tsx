import { ReactNode } from 'react'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  return (
    <div data-testid="page-container" className={styles.pageContainer}>
      {children}
    </div>
  )
}

export default PageContainer
