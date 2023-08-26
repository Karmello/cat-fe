import { ReactNode } from 'react'
import { Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Loader } from 'client/components'
import ListNav from './ListNav/list-nav'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list.module.scss'

type Props = {
  data: { count: number; data: unknown[] }
  renderItem: (item: unknown, i: number) => ReactNode
  title?: string
  displayScrollTopBtn?: boolean
  isLoading?: boolean
  noItemsMsg?: string
  activePage?: number
  onPageNoChange?: (pageNo: number) => void
  readItemsMaxCount?: number
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const List = ({
  data = { count: 0, data: [] },
  renderItem,
  title = '',
  displayScrollTopBtn = false,
  isLoading = false,
  noItemsMsg,
  activePage,
  onPageNoChange,
  readItemsMaxCount,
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
      {/* <ListNav
        data={data}
        isLoading={isLoading}
        activePage={activePage}
        onPageNoChange={onPageNoChange}
        readItemsMaxCount={readItemsMaxCount}
      /> */}
      <div className={styles.itemsContainer} style={{ opacity: isLoading ? 0.5 : 1 }}>
        {!isLoading && !data.data.length && (
          <div className={classNames(globalStyles.centered, styles.noItemsInfoContainer)}>
            <Header
              as="h4"
              content={noItemsMsg || t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          </div>
        )}
        {data.data?.map(renderItem)}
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
