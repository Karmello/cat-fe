import { ReactNode } from 'react'
import { Container } from 'semantic-ui-react'

type Props = {
  children: ReactNode
}

const style = {
  margin: '0 auto',
  padding: '8em 2em 8em 2em',
  maxWidth: '1200px',
  minHeight: '100vh',
  // height: '100%',
}

const PageContainer = ({ children }: Props) => {
  return (
    <Container fluid>
      <div style={style}>{children}</div>
    </Container>
  )
}

export default PageContainer
