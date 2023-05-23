import { ReactNode } from 'react'
import { Container } from 'semantic-ui-react'

import styles from './styles.module.css'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  return (
    <Container fluid>
      <div className={styles.pageContainer}>{children}</div>
    </Container>
  )
}

export default PageContainer
