import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Icon, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { PageKey, State } from 'client/utils'
import { formatNumber } from 'client/helpers'
import { setPageState } from 'client/store/actions'

import styles from './list-nav.module.scss'

type Props = {
  data: {
    count: number
    data: IQuestion[]
  }
  isLoading: boolean
}

const ListNav = ({ data = { count: 0, data: [] }, isLoading }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { pageNo: activePage } = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE
  )

  const totalPages = Math.ceil(data.count / READ_QUESTIONS_MAX)

  const onPageNoChange = useCallback(
    (pageNo: number) => {
      if (!isLoading) {
        dispatch(setPageState(PageKey.BrowseQuestionsPage, { pageNo }))
      }
    },
    [dispatch, isLoading]
  )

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
        disabled={isLoading}
      />
    )
  }, [isLoading, activePage, totalPages, onPageNoChange, t])

  return (
    <div className={styles.nav}>
      <div className={styles.navItem}>
        <Statistic size="tiny">
          <Statistic.Value className={styles.statsValue}>
            {formatNumber(data.count)}
          </Statistic.Value>
          <Statistic.Label className={styles.statsLabel}>
            {t('browseQuestionsPage.list.total')}
          </Statistic.Label>
        </Statistic>
      </div>
      <div className={styles.navItem}>
        {totalPages > 1 ? (
          <Pagination
            className={styles.navPagination}
            disabled={isLoading}
            siblingRange={0}
            boundaryRange={0}
            ellipsisItem={null}
            activePage={activePage}
            totalPages={totalPages}
            onPageChange={(e, data) => onPageNoChange(Number(data.activePage))}
            firstItem={{
              content: (
                <Icon name="angle double left" disabled={isLoading || activePage === 1} />
              ),
              icon: true,
            }}
            lastItem={{
              content: (
                <Icon
                  name="angle double right"
                  disabled={isLoading || activePage === totalPages}
                />
              ),
              icon: true,
            }}
            prevItem={{
              content: (
                <Icon name="angle left" disabled={isLoading || activePage === 1} />
              ),
              icon: true,
            }}
            nextItem={{
              content: (
                <Icon
                  name="angle right"
                  disabled={isLoading || activePage === totalPages}
                />
              ),
              icon: true,
            }}
            pageItem={{ content: NavDropdown }}
          />
        ) : null}
      </div>
    </div>
  )
}

export default ListNav
