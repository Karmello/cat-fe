import { ReactNode } from 'react'
import { Header, Button, Divider, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Loader } from 'client/ui-building-blocks'
import ListNav from './ListNav/list-nav'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list.module.scss'

type Props = {
  data: { count: number; data: unknown[] }
  renderItem: (item: unknown, i: number) => ReactNode
  title?: string
  displayScrollTopBtn?: boolean
  isLoading?: boolean
  isFetching?: boolean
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
  title,
  displayScrollTopBtn,
  isLoading,
  isFetching,
  noItemsMsg,
  activePage,
  onPageNoChange,
  readItemsMaxCount,
}: Props) => {
  const { t } = useTranslation()

  return (
    <div className={styles.list}>
      <Segment basic>
        <ListNav
          data={data}
          isDisabled={isLoading || isFetching}
          activePage={activePage}
          onPageNoChange={onPageNoChange}
          readItemsMaxCount={readItemsMaxCount}
        />
        {title ? (
          <>
            <Header as="h4" className={globalStyles.text}>
              {title}
            </Header>
            <Divider />
          </>
        ) : null}
        <Loader active={isLoading || (isFetching && !data?.data.length)} />
        <div
          className={styles.itemsContainer}
          style={{ opacity: isLoading || isFetching ? 0.5 : 1 }}
        >
          {!isLoading && !isFetching && !data.data.length && (
            <div
              className={classNames(globalStyles.centered, styles.noItemsInfoContainer)}
            >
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
          <div className={globalStyles.centered}>
            <Button
              data-testid="scroll-top-btn"
              size="large"
              icon="angle double up"
              onClick={scrollToTop}
              className={globalStyles.secondaryBtn}
            />
          </div>
        )}
        <Divider hidden section />
      </Segment>
    </div>
  )
}

export default List
