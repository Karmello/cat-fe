import { ReactNode } from 'react'
import { Container } from 'semantic-ui-react'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  return (
    <Container fluid>
      <div style={{ minHeight: '120vh' }} className={styles.pageContainer}>
        {children}
      </div>
    </Container>
  )
}

export default PageContainer
