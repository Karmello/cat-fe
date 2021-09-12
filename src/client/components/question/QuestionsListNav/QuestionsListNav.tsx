import React from 'react'
import { connect } from 'react-redux'

import { Icon, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { TStore } from 'utils/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

const QuestionsListNav = ({
  questions,
  totalPages,
  paginationDisabled,
  activePage,
  hideTotal,
  onPageNoChange,
}) => (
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
          disabled={paginationDisabled}
          siblingRange={0}
          boundaryRange={0}
          ellipsisItem={null}
          activePage={activePage}
          totalPages={totalPages}
          onPageChange={(e, data) => onPageNoChange(data.activePage)}
          firstItem={{
            content: (
              <Icon name="angle double left" disabled={paginationDisabled || activePage === 1} />
            ),
            icon: true,
          }}
          lastItem={{
            content: (
              <Icon
                name="angle double right"
                disabled={paginationDisabled || activePage === totalPages}
              />
            ),
            icon: true,
          }}
          prevItem={{
            content: <Icon name="angle left" disabled={paginationDisabled || activePage === 1} />,
            icon: true,
          }}
          nextItem={{
            content: (
              <Icon name="angle right" disabled={paginationDisabled || activePage === totalPages} />
            ),
            icon: true,
          }}
          pageItem={{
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
          }}
        />
      </div>
    )}
  </div>
)

export default connect((store: TStore) => ({
  questions: store.remoteData.questions,
}))(QuestionsListNav)
