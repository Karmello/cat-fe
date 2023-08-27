import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, Pagination, Dropdown } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list-nav.module.scss'

type Props = {
  data: {
    count: number
    data: unknown[]
  }
  isDisabled: boolean
  activePage: number
  onPageNoChange: (pageNo: number) => void
  readItemsMaxCount: number
}

const ListNav = ({
  data = { count: 0, data: [] },
  isDisabled,
  activePage,
  onPageNoChange,
  readItemsMaxCount,
}: Props) => {
  const { t } = useTranslation()

  const totalPages = Math.ceil(data.count / readItemsMaxCount) || 1

  const NavDropdown = useMemo(() => {
    return (
      <Dropdown
        className={styles.navDropdown}
        text={t('browseQuestionsPage.list.pagination.pageNo', { pageNo: activePage })}
        value={activePage}
        icon={null}
        selection
        compact
        placeholder={t('browseQuestionsPage.list.pagination.placeholder')}
        options={Array.from({ length: totalPages }).map((value, index) => ({
          key: index + 1,
          value: index + 1,
          text: index + 1,
        }))}
        onChange={(e, data) => onPageNoChange(Number(data.value))}
        disabled={isDisabled || totalPages <= 1}
      />
    )
  }, [isDisabled, activePage, totalPages, onPageNoChange, t])

  if (activePage === undefined || !onPageNoChange) {
    return null
  }

  return (
    <div className={globalStyles.rightAligned}>
      <Pagination
        className={styles.navPagination}
        disabled={isDisabled}
        siblingRange={0}
        boundaryRange={0}
        ellipsisItem={null}
        activePage={activePage}
        totalPages={totalPages}
        onPageChange={(e, data) => onPageNoChange(Number(data.activePage))}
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
            <Icon name="angle right" disabled={isDisabled || activePage === totalPages} />
          ),
          icon: true,
        }}
        pageItem={{ content: NavDropdown }}
      />
    </div>
  )
}

export default ListNav
