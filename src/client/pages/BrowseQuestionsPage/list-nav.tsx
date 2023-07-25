import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Icon, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { PageKey, State } from 'client/utils'
import { formatNumber } from 'client/helpers'
import { setPageState } from 'client/store/actions'

import styles from './styles.module.css'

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

  const onPageNoChange = (pageNo: number) => {
    if (!isLoading) {
      dispatch(setPageState(PageKey.BrowseQuestionsPage, { pageNo }))
    }
  }

  const NavDropdown = (
    <Dropdown
      text={t('browseQuestionsPage.list.pagination.pageNo', { pageNo: activePage })}
      value={activePage}
      style={{
        border: 'none',
        borderRight: '1px solid lightgray',
        borderRadius: 0,
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        minWidth: '125px',
      }}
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

  return (
    <div className={styles.Nav}>
      <div className={styles.NavItem}>
        {totalPages ? (
          <Pagination
            disabled={isLoading}
            style={{ height: '40px' }}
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
      <div className={styles.NavItem}>
        <Statistic size="tiny" color="yellow">
          <Statistic.Value style={{ fontWeight: 'bold' }}>
            {formatNumber(data.count)}
          </Statistic.Value>
          <Statistic.Label style={{ marginTop: 10 }}>
            {t('browseQuestionsPage.list.total')}
          </Statistic.Label>
        </Statistic>
      </div>
    </div>
  )
}

export default ListNav
