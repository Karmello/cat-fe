import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Icon, Pagination, Dropdown } from 'client/semantic-imports'

import AppDivider from '../AppDivider/app-divider'

import styles from './app-navigation.module.scss'
import classes from '../classes.module.scss'

type Props = {
  data?: {
    count: number
    data: unknown[]
  }
  isDisabled: boolean
  centered?: boolean
  pageSize: number
  activePage: number
  onPageChange: (pageNo: number) => void
}

const AppNavigation = ({
  data = { count: 0, data: [] },
  isDisabled,
  centered = false,
  pageSize,
  activePage,
  onPageChange,
}: Props) => {
  const { t } = useTranslation()

  const totalPages = Math.ceil(data.count / pageSize) || 1

  const PageSelect = useMemo(() => {
    return (
      <Dropdown
        data-testid="app-navigation-page-select"
        className={styles.pageSelect}
        text={t('common.list.pagination.pageNo', { pageNo: activePage })}
        value={activePage}
        icon={null}
        selection
        compact
        fluid
        placeholder={t('common.list.pagination.placeholder')}
        options={Array.from({ length: totalPages }).map((value, index) => ({
          key: index + 1,
          value: index + 1,
          text: index + 1,
        }))}
        onChange={(e, data) => onPageChange(Number(data.value))}
      />
    )
  }, [activePage, totalPages, onPageChange, t])

  if (activePage === undefined || !onPageChange || totalPages <= 1) {
    return null
  }

  return (
    <div data-testid="app-navigation" className="appNavigation">
      <Pagination
        className={classNames(styles.appNavigation, centered && classes.center)}
        disabled={isDisabled}
        siblingRange={0}
        boundaryRange={0}
        ellipsisItem={null}
        activePage={activePage}
        totalPages={totalPages}
        onPageChange={(e, data) => onPageChange(Number(data.activePage))}
        firstItem={{
          content: (
            <Icon name="angle double left" disabled={isDisabled || activePage === 1} />
          ),
          icon: true,
        }}
        lastItem={{
          content: (
            <Icon
              name="angle double right"
              disabled={isDisabled || activePage === totalPages}
            />
          ),
          icon: true,
        }}
        prevItem={{
          content: <Icon name="angle left" disabled={isDisabled || activePage === 1} />,
          icon: true,
        }}
        nextItem={{
          content: (
            <Icon
              data-testid="next-item-icon"
              name="angle right"
              disabled={isDisabled || activePage === totalPages}
            />
          ),
          icon: true,
        }}
        pageItem={{ content: PageSelect }}
      />
      <AppDivider size="large" />
    </div>
  )
}

export default AppNavigation
