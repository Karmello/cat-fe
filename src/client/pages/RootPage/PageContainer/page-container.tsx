import { ReactNode } from 'react'

import { Container } from 'client/semantic-imports'
import { AppDivider } from 'client/ui-building-blocks'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  return (
    <Container fluid data-testid="page-container">
      <div className={styles.pageContainer}>
        <AppDivider />
        {children}
        <AppDivider size="double_extra_large" />
      </div>
    </Container>
  )
}

export default PageContainer
