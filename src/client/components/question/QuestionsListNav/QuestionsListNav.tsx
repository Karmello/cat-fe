import React from 'react'

import { Icon, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  questions: { count: number; data: IQuestion[] }
  totalPages: number
  activePage?: number
  hideNav?: boolean
  hideTotal?: boolean
  onPageNoChange: (pageNo) => void
}

const QuestionsListNav = ({
  questions,
  totalPages,
  activePage,
  hideTotal,
  onPageNoChange,
}: TProps) => (
  <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-evenly' }}>
    {!hideTotal && (
      <div style={{ display: 'flex', alignItems: 'flex-end', margin: '7px 15px 7px 15px' }}>
        <div>
          <Statistic
            size="tiny"
            label={dict.browseQuestionsPage.list.found}
            style={{ whiteSpace: 'nowrap', paddingRight: '10px' }}
          />
        </div>
        <div>
          <Statistic
            size="tiny"
            color="yellow"
            value={formatNumber(questions.count)}
            style={{ whiteSpace: 'nowrap' }}
          />
        </div>
      </div>
    )}
    {totalPages > 1 && (
      <div style={{ margin: '7px 15px 7px 15px' }}>
        <Pagination
          style={{ height: '40px' }}
          siblingRange={0}
          boundaryRange={0}
          ellipsisItem={null}
          activePage={activePage}
          totalPages={totalPages}
          onPageChange={(e, data) => onPageNoChange(data.activePage)}
          firstItem={{
            content: <Icon name="angle double left" disabled={activePage === 1} />,
            icon: true,
          }}
          lastItem={{
            content: <Icon name="angle double right" disabled={activePage === totalPages} />,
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
          pageItem={
            !hideTotal
              ? {
                  content: (
                    <Dropdown
                      text={dict.browseQuestionsPage.list.pagination.pageNo(activePage)}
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
                      placeholder={dict.browseQuestionsPage.list.pagination.placeholder}
                      options={Array.from({ length: totalPages }).map((value, index) => ({
                        key: index + 1,
                        value: index + 1,
                        text: index + 1,
                      }))}
                      onChange={(e, data) => onPageNoChange(data.value)}
                    />
                  ),
                }
              : null
          }
        />
      </div>
    )}
  </div>
)

export default QuestionsListNav
