import { ReactNode } from 'react'
import { useLocation } from 'react-router'

import { Container } from 'client/semantic-imports'
import { AppDivider } from 'client/ui-building-blocks'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  const { pathname } = useLocation()

  const noVerticalCentering = ['/home', '/auth', '/browse', '/profile'].includes(pathname)

  return (
    <Container fluid data-testid="page-container">
      <div className={styles.pageContainer}>
        <div className={!noVerticalCentering ? styles.verticallyCentered : undefined}>
          <AppDivider size="L" />
          {children}
        </div>
      </div>
    </Container>
  )
}

export default PageContainer
