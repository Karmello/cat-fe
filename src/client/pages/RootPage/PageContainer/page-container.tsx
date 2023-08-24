import { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Container } from 'semantic-ui-react'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  const { pathname } = useLocation()

  const style = { minHeight: '130vh', paddingLeft: '0em', paddingRight: '0em' }

  if (!['/question', '/random'].includes(pathname)) {
    style.paddingLeft = '2em'
    style.paddingRight = '2em'
  }

  return (
    <Container fluid>
      <div style={style} className={styles.pageContainer}>
        {children}
      </div>
    </Container>
  )
}

export default PageContainer
