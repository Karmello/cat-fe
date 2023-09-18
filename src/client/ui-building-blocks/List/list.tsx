import { MouseEvent, ReactNode } from 'react'
import { Header, Button, Divider } from 'client/semantic-imports'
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
        </>
      ) : null}
      {activePage !== undefined && onPageChange ? (
        <>
          <ListNav
            data={data}
            isDisabled={isLoading || isFetching}
            pageSize={pageSize}
            activePage={activePage}
            onPageChange={onPageChange}
          />
          <Divider hidden section />
        </>
      ) : (
        <Divider hidden />
      )}
      <div className={styles.results}>
        <div
          className={styles.items}
          // style={{ opacity: isLoading || isFetching ? 0.5 : 1 }}
        >
          {data.data?.map(renderItem)}
        </div>
        {!isLoading && !isFetching && !data.data.length && (
          <div className={classNames(globalStyles.centered, styles.noItemsInfo)}>
            <Header
              as="h4"
              content={noItemsMsg || t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          </div>
        )}
        <Loader active={isLoading || (isFetching && !data?.data.length)} size="tiny" />
      </div>
      {pageSize !== undefined && data?.data?.length >= pageSize / 2 && (
        <div className={globalStyles.centered}>
          <Button
            data-testid="scroll-top-btn"
            aria-label="Scroll top button"
            icon="angle double up"
            onClick={scrollToTop}
            className={globalStyles.secondaryBtn}
          />
        </div>
      )}
    </div>
  )
}

export default List
