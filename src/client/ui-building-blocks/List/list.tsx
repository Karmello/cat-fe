import { MouseEvent, ReactNode } from 'react'
import { Header, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { AppButton, AppDivider, AppHeader, AppLoader, AppListLayout } from '..'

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
  isGrid?: boolean
  onPageChange?: (pageNo: number) => void
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const onListHeaderClick = (e: MouseEvent<HTMLSpanElement>) => {
  e.currentTarget.parentNode.parentNode.parentNode.children[0].scrollIntoView({
    behavior: 'smooth',
  })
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
  isGrid,
  onPageChange,
}: Props) => {
  const { t } = useTranslation()

  return (
    <div data-testid="list" className={styles.list}>
      <AppDivider />
      {title ? (
        <>
          <AppHeader dataTestId="title" text={title} onClick={onListHeaderClick} />
          <AppDivider border size="small" />
          <AppDivider />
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
        <AppListLayout grid={isGrid}>{data.data?.map(renderItem)}</AppListLayout>
        {!isLoading && !isFetching && !data.data.length && (
          <div className={classNames(globalStyles.centered, styles.noItemsInfo)}>
            <Header
              as="h4"
              content={noItemsMsg || t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          </div>
        )}
        <AppLoader active={isLoading || (isFetching && !data?.data.length)} size="tiny" />
      </div>
      {pageSize !== undefined && data?.data?.length >= pageSize / 2 && (
        <div className={globalStyles.centered}>
          <AppButton
            variant="secondary"
            iconName="scrollTop"
            size="small"
            onClick={scrollToTop}
            data-testid="scroll-top-btn"
            aria-label="Scroll top button"
          />
        </div>
      )}
    </div>
  )
}

export default List
