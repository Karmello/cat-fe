import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, Pagination, Dropdown } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './navigation.module.scss'

type Props = {
  data?: {
    count: number
    data: unknown[]
  }
  isDisabled: boolean
  pageSize: number
  activePage: number
  onPageChange: (pageNo: number) => void
}

const Navigation = ({
  data = { count: 0, data: [] },
  isDisabled,
  pageSize,
  activePage,
  onPageChange,
}: Props) => {
  const { t } = useTranslation()

  const totalPages = Math.ceil(data.count / pageSize) || 1

  const NavDropdown = useMemo(() => {
    return (
      <Dropdown
        data-testid="list-navigation-dropdown"
        className={styles.navDropdown}
        text={t('common.list.pagination.pageNo', { pageNo: activePage })}
        value={activePage}
        icon={null}
        selection
        compact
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

  if (activePage === undefined || !onPageChange) {
    return null
  }

  return (
    <div data-testid="list-navigation" className={globalStyles.centered}>
      <Pagination
        className={styles.navPagination}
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
        pageItem={{ content: NavDropdown }}
      />
    </div>
  )
}

export default Navigation
