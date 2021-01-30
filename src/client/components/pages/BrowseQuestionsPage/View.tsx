import React from 'react'
import get from 'lodash/get'

import {
  Header,
  Icon,
  Divider,
  Pagination,
  Statistic,
  Button,
  Dropdown,
  Label,
  Segment,
  Placeholder,
} from 'semantic-ui-react'

import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'utils/index'
import { BrowseQuestionsForm } from 'client/components/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

import QuestionList from './QuestionList'

export default ({
  children,
  dispatch,
  totalPages,
  activePage,
  setActivePage,
  paginationDisabled,
  setPaginationDisabled,
  remoteData,
  currentQuestionId,
  onPageNoChange,
  onScrollUpBtnClick,
  onRemoveUsername,
  browseQuestionsForm,
}) => (
  <>
    <Segment tertiary>
      <Header as="h4">
        <div style={{ position: 'relative', top: '2px' }}>
          <Icon name="search" color="blue" />
          <span style={{ marginLeft: '5px' }}>{dict.browseQuestionsPage.header}</span>
          <span
            style={{
              float: 'right',
              visibility: browseQuestionsForm.userFilter ? 'visible' : 'hidden',
              marginLeft: '15px',
              position: 'relative',
              top: '-6px',
            }}
          >
            <Label size="large">
              {remoteData.profileData && remoteData.profileData.user.username}
              <Icon name="delete" onClick={onRemoveUsername} />
            </Label>
          </span>
        </div>
      </Header>
    </Segment>
    <Divider hidden />
    <BrowseQuestionsForm
      remoteData={remoteData}
      activePage={activePage}
      setActivePage={setActivePage}
      browseQuestionsForm={browseQuestionsForm}
    >
      {(isSubmitting, setValues) => {
        /* istanbul ignore next */
        if (isSubmitting !== paginationDisabled) setPaginationDisabled(isSubmitting)
        children(setValues)
      }}
    </BrowseQuestionsForm>
    <div id="questionListSection">
      <Divider hidden />
      <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
        <div style={{ flex: 1, height: '50px' }}>
          <Statistic
            horizontal
            size="tiny"
            label={
              /* istanbul ignore next */
              dict.browseQuestionsPage.list.itemsFoundText(
                remoteData.questions.count,
                get(browseQuestionsForm, 'userFilter.username', null),
                browseQuestionsForm.filter
              )
            }
            value={formatNumber(remoteData.questions.count)}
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
              onPageChange={
                /* istanbul ignore next */
                (e, data) => onPageNoChange(data.activePage)
              }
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
                  onChange={
                    /* istanbul ignore next */
                    (e, data) => onPageNoChange(data.value)
                  }
                />
              }
            />
          </div>
        )}
      </div>
      {paginationDisabled ? (
        <div style={{ height: '20px' }}>
          <Placeholder fluid>
            <Placeholder.Line />
          </Placeholder>
        </div>
      ) : (
        <Divider hidden />
      )}
      <QuestionList
        dispatch={dispatch}
        remoteData={remoteData}
        currentQuestionId={currentQuestionId}
      />
      {remoteData.questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden />
          <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
        </>
      )}
    </div>
  </>
)
