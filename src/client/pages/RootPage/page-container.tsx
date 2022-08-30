import { ReactNode, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { Container } from 'semantic-ui-react'

import { usePage } from 'client/hooks'

type Props = {
  children: ReactNode
}

const style = {
  maxWidth: '1000px',
  margin: '0 auto',
  padding: '8em 1em 8em 1em',
}

const PageContainer = ({ children }: Props) => {
  const { pathname } = useLocation()
  const { getPageByPath } = usePage()

  return useMemo(() => {
    return (
      <Container fluid>
        <div
          style={{
            ...style,
            ...(getPageByPath(pathname).style || {}),
          }}
        >
          {children}
        </div>
      </Container>
    )
  }, [children, pathname])
}

export default PageContainer
