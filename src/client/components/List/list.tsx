import { ReactNode } from 'react'
import { Placeholder, Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list.module.scss'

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
          <Header as="h4" className={globalStyles.text}>
            {title}
          </Header>
          <Divider />
        </>
      )}
      <div className={styles.list}>
        <div
          className={styles.loaderContainer}
          style={{ display: isLoading ? 'initial' : 'none' }}
        >
          <Placeholder fluid className={styles.placeholder}>
            <Placeholder.Image />
          </Placeholder>
        </div>
        <div className={styles.itemsContainer} style={{ padding: data?.length ? 15 : 0 }}>
          <>
            {!data.length && !isLoading && (
              <Header
                as="h4"
                content={t('common.info.nothingToDisplay')}
                className={globalStyles.text}
              />
            )}
            {data.map(renderItem)}
          </>
        </div>
      </div>
      {displayScrollTopBtn && (
        <div className={globalStyles.centered}>
          <Divider hidden section />
          <Button
            data-testid="scroll-top-btn"
            size="large"
            icon="angle double up"
            onClick={scrollToTop}
            className={globalStyles.secondaryBtn}
          />
        </div>
      )}
    </>
  )
}

export default List
