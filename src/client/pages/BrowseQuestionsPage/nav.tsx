import { useTranslation } from 'react-i18next'
import { Icon, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { formatNumber } from 'client/helpers'
import { useBrowseQuestionsContext, useStoreData } from 'client/hooks'

type Props = {
  data: {
    count: number
    data: IQuestion[]
  }
  onPageNoChange: (pageNo: number) => void
}

const Nav = ({ data = { count: 0, data: [] }, onPageNoChange }: Props) => {
  const { t } = useTranslation()
  const { activePage } = useBrowseQuestionsContext()

  const {
    form: {
      [FormName.BrowseQuestionsForm]: { filter },
    },
  } = useStoreData()

  const totalPages = Math.ceil(data.count / READ_QUESTIONS_MAX)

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
      search
      selection
      compact
      placeholder={t('browseQuestionsPage.list.pagination.placeholder')}
      options={Array.from({ length: totalPages }).map((value, index) => ({
        key: index + 1,
        value: index + 1,
        text: index + 1,
      }))}
      onChange={(e, data) => onPageNoChange(Number(data.value))}
    />
  )

  return (
    <div
      style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-evenly' }}
    >
      {
        <div
          style={{ display: 'flex', alignItems: 'flex-end', margin: '7px 15px 7px 15px' }}
        >
          <div>
            <Statistic
              size="tiny"
              label={
                t('browseQuestionsPage.fields.filter', { returnObjects: true })[filter]
              }
              style={{ whiteSpace: 'nowrap', paddingRight: '10px' }}
            />
          </div>
          <div>
            <Statistic
              size="tiny"
              color="yellow"
              value={formatNumber(data.count)}
              style={{ whiteSpace: 'nowrap' }}
            />
          </div>
        </div>
      }
      {totalPages > 1 && (
        <div style={{ margin: '7px 15px 7px 15px' }}>
          <Pagination
            style={{ height: '40px' }}
            siblingRange={0}
            boundaryRange={0}
            ellipsisItem={null}
            activePage={activePage}
            totalPages={totalPages}
            onPageChange={(e, data) => onPageNoChange(Number(data.activePage))}
            firstItem={{
              content: <Icon name="angle double left" disabled={activePage === 1} />,
              icon: true,
            }}
            lastItem={{
              content: (
                <Icon name="angle double right" disabled={activePage === totalPages} />
              ),
              icon: true,
            }}
            prevItem={{
              content: <Icon name="angle left" disabled={activePage === 1} />,
              icon: true,
            }}
            nextItem={{
              content: <Icon name="angle right" disabled={activePage === totalPages} />,
              icon: true,
            }}
            pageItem={{ content: NavDropdown }}
          />
        </div>
      )}
    </div>
  )
}

export default Nav
