import { ReactNode } from 'react'
import { Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list.module.scss'
import Loader from '../Loader/loader'

type Props = {
  data: unknown[]
  renderItem: (item: unknown, i: number) => ReactNode
  title?: string
  displayScrollTopBtn?: boolean
  isLoading?: boolean
  noItemsMsg?: string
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
  noItemsMsg,
}: Props) => {
  const { t } = useTranslation()

  return (
    <div className={styles.list}>
      {title ? (
        <>
          <Header as="h4" className={globalStyles.text}>
            {title}
          </Header>
          <Divider />
          <Loader active={isLoading} />
        </>
      ) : null}
      <div className={styles.itemsContainer} style={{ opacity: isLoading ? 0.5 : 1 }}>
        {!isLoading && !data.length && (
          <div className={classNames(globalStyles.centered, styles.noItemsInfoContainer)}>
            <Header
              as="h4"
              content={noItemsMsg || t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          </div>
        )}
        {data.map(renderItem)}
      </div>
      {displayScrollTopBtn && (
        <>
          <Divider hidden section />
          <div className={globalStyles.centered}>
            <Button
              data-testid="scroll-top-btn"
              size="large"
              icon="angle double up"
              onClick={scrollToTop}
              className={globalStyles.secondaryBtn}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default List
