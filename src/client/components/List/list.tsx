import { ReactNode } from 'react'
import { Placeholder, Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

type Props = {
  isLoading: boolean
  data: unknown[]
  title?: string
  mapCallback: (item: unknown, i: number) => ReactNode
  displayScrollTopBtn?: boolean
}

const scrollToTop = () => {
  window.scrollTo(0, 0)
}

const List = ({
  isLoading = false,
  data = [],
  title = '',
  mapCallback,
  displayScrollTopBtn = false,
}: Props) => {
  const { t } = useTranslation()

  return (
    <>
      {title && (
        <>
          <Header as="h4" color="blue">
            {title}
          </Header>
          <Divider />
        </>
      )}
      <div style={{ position: 'relative', minHeight: 7 }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: isLoading ? 'initial' : 'none',
          }}
        >
          <Placeholder fluid style={{ height: '100%', minHeight: 20 }}>
            <Placeholder.Image />
          </Placeholder>
        </div>
        <div
          style={{
            display: 'flex',
            flexFlow: 'row wrap',
            justifyContent: 'center',
            padding: data?.length ? 15 : 0,
          }}
        >
          <>
            {!data.length && !isLoading && t('common.info.nothingToDisplay')}
            {data.map(mapCallback)}
          </>
        </div>
      </div>
      {displayScrollTopBtn && (
        <div style={{ textAlign: 'right' }}>
          <Divider hidden />
          <Button icon="angle double up" onClick={scrollToTop} />
        </div>
      )}
    </>
  )
}

export default List
