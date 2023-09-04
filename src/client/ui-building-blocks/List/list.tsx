import { MouseEvent, ReactNode } from 'react'
import { Header, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Loader } from 'client/ui-building-blocks'
import ListNav from './ListNav/list-nav'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list.module.scss'

type Props = {
  data?: { count: number; data: unknown[] }
  renderItem: (item: unknown, i: number) => ReactNode
  title?: string
  isLoading?: boolean
  isFetching?: boolean
  noItemsMsg?: string
  pageSize?: number
  activePage?: number
  onPageChange?: (pageNo: number) => void
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const onListHeaderClick = (e: MouseEvent<HTMLSpanElement>) => {
  e.currentTarget.parentNode.parentNode.children[0].scrollIntoView({ behavior: 'smooth' })
}

const List = ({
  data = { count: 0, data: [] },
  renderItem,
  title,
  isLoading,
  isFetching,
  noItemsMsg,
  pageSize,
  activePage,
  onPageChange,
}: Props) => {
  const { t } = useTranslation()

  return (
    <div data-testid="list" className={styles.list}>
      <Divider hidden />
      <ListNav
        data={data}
        isDisabled={isLoading || isFetching}
        pageSize={pageSize}
        activePage={activePage}
        onPageChange={onPageChange}
      />
      <Divider hidden />
      {title ? (
        <>
          <Header as="h4" className={globalStyles.text}>
            <span
              data-testid="title"
              className={styles.listHeader}
              onClick={onListHeaderClick}
            >
              {title}
            </span>
          </Header>
          <Divider />
          <Divider hidden />
        </>
      ) : null}
      <div className={styles.itemsContainer}>
        {!isLoading && !isFetching && !data.data.length && (
          <div className={classNames(globalStyles.centered, styles.noItemsInfoContainer)}>
            <Header
              as="h4"
              content={noItemsMsg || t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          </div>
        )}
        {data.data?.map(renderItem)}
        <Loader
          active={isLoading || (isFetching && !data?.data.length)}
          style={{ opacity: 1 }}
        />
      </div>
      {pageSize !== undefined && data?.data?.length >= pageSize / 2 && (
        <>
          <Divider hidden section />
          <div className={globalStyles.centered}>
            <Button
              data-testid="scroll-top-btn"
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
