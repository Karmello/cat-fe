import { ReactNode } from 'react'
import { Placeholder, Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

type Props = {
  data: unknown[]
  renderItem: (item: unknown, i: number) => ReactNode
  title?: string
  displayScrollTopBtn?: boolean
  isLoading?: boolean
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const List = ({
  data = [],
  renderItem,
  title = '',
  displayScrollTopBtn = false,
  isLoading = false,
}: Props) => {
  const { t } = useTranslation()

  return (
    <>
      {title && (
        <>
          <Header as="h4">{title}</Header>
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
            {data.map(renderItem)}
          </>
        </div>
      </div>
      {displayScrollTopBtn && (
        <div style={{ textAlign: 'right' }}>
          <Divider hidden />
          <Button
            data-testid="scroll-top-btn"
            secondary
            basic
            size="small"
            icon="angle double up"
            onClick={scrollToTop}
          />
        </div>
      )}
    </>
  )
}

export default List
