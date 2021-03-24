import React from 'react'
import { connect } from 'react-redux'
import get from 'lodash/get'

import { Icon, Divider, Pagination, Statistic, Dropdown } from 'semantic-ui-react'

import { TStore, FormName } from 'utils/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

const QuestionsListNav = ({
  questions,
  browseQuestionsForm,
  totalPages,
  paginationDisabled,
  activePage,
  onPageNoChange,
}) => (
  <div id="questionListSection">
    <Divider hidden section />
    <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
      <div style={{ flex: 1, height: '50px' }}>
        <Statistic
          horizontal
          size="tiny"
          label={dict.browseQuestionsPage.list.itemsFoundText(
            questions.count,
            get(browseQuestionsForm, 'userFilter.username', null),
            browseQuestionsForm.filter
          )}
          value={formatNumber(questions.count)}
          style={{ whiteSpace: 'nowrap' }}
        />
      </div>
      {totalPages > 1 && (
        <div
          style={{
            flex: 1,
            paddingLeft: '25px',
            textAlign: 'right',
          }}
        >
          <Pagination
            disabled={paginationDisabled}
            siblingRange={0}
            boundaryRange={0}
            ellipsisItem={null}
            activePage={activePage}
            totalPages={totalPages}
            onPageChange={(e, data) => onPageNoChange(data.activePage)}
            firstItem={{ content: <Icon name="angle double left" />, icon: true }}
            lastItem={{ content: <Icon name="angle double right" />, icon: true }}
            prevItem={{ content: <Icon name="angle left" />, icon: true }}
            nextItem={{ content: <Icon name="angle right" />, icon: true }}
            pageItem={
              <Dropdown
                text={dict.browseQuestionsPage.list.pagination.pageNo(activePage)}
                style={{
                  border: 'none',
                  borderRight: '1px solid lightgray',
                  borderRadius: 0,
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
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
            }
          />
        </div>
      )}
    </div>
  </div>
)

export default connect((store: TStore) => ({
  questions: store.remoteData.questions,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionsListNav)
