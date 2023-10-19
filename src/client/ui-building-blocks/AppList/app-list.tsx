import { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { AppButton, AppDivider, AppLoader, AppListLayout, AppParagraph } from '..'
import Header from './Header/header'
import Navigation from './Navigation/navigation'

import styles from './app-list.module.scss'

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

const AppList = ({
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

  const displayHeader = Boolean(title)
  const displayNavigation = onPageChange && activePage !== undefined
  const displayNoItemsInfo = !isLoading && !isFetching && !data.data.length
  const displayScrollTopBtn = pageSize !== undefined && data?.data?.length >= pageSize / 2
  const displayLoader = isLoading || (isFetching && !data?.data.length)

  return (
    <div data-testid="app-list" className={styles.appList}>
      <AppDivider />
      {displayHeader && <Header title={title} />}
      {displayNavigation && (
        <Navigation
          data={data}
          isDisabled={isLoading || isFetching}
          pageSize={pageSize}
          activePage={activePage}
          onPageChange={onPageChange}
        />
      )}
      <AppListLayout grid={isGrid}>{data.data?.map(renderItem)}</AppListLayout>
      {displayNoItemsInfo && (
        <AppParagraph text={noItemsMsg || t('common.info.nothingToDisplay')} centered />
      )}
      {displayScrollTopBtn && (
        <AppButton
          variant="secondary"
          iconName="scrollTop"
          size="small"
          centered
          onClick={scrollToTop}
          data-testid="scroll-top-btn"
          aria-label="Scroll top button"
        />
      )}
      <AppLoader active={displayLoader} size="tiny" />
    </div>
  )
}

export default AppList
