import { ReactNode } from 'react'
import { Container } from 'semantic-ui-react'

import classes from './styles.module.css'

type Props = {
  children: ReactNode
}

const style = {
  margin: '0 auto',
  maxWidth: '1200px',
  minHeight: '100vh',
}

const PageContainer = ({ children }: Props) => {
  return (
    <Container fluid>
      <div style={style} className={classes.pageContainer}>
        {children}
      </div>
    </Container>
  )
}

export default PageContainer
