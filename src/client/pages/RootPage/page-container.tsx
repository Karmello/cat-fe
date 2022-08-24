import { ReactNode, useMemo } from 'react'
import { Container } from 'semantic-ui-react'

import { useStoreData, usePage } from 'client/hooks'

type Props = {
  children: ReactNode
}

const style = {
  maxWidth: '1000px',
  margin: '0 auto',
  padding: '8em 1em 8em 1em',
}

const PageContainer = ({ children }: Props) => {
  const {
    app: { currentPageKey },
  } = useStoreData()

  const { config } = usePage()

  return useMemo(() => {
    return (
      <Container fluid>
        <div
          style={{
            ...style,
            ...(config[currentPageKey].style || {}),
          }}
        >
          {children}
        </div>
      </Container>
    )
  }, [children, currentPageKey])
}

export default PageContainer
