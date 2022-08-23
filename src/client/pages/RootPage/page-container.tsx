import { ReactNode, useMemo } from 'react'
import { Container } from 'semantic-ui-react'

const PageContainer = ({ children }: { children: ReactNode }) => {
  return useMemo(() => {
    return (
      <Container fluid>
        <div
          style={{
            minHeight: '180em',
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '8em 1em 8em 1em',
          }}
        >
          {children}
        </div>
      </Container>
    )
  }, [children])
}

export default PageContainer
