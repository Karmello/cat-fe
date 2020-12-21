import React from 'react'
import get from 'lodash/get'

import {
  Header,
  Icon,
  Divider,
  Pagination,
  Message,
  Statistic,
  Button,
  Dropdown,
  Label,
} from 'semantic-ui-react'

import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS } from 'utils/index'
import { BrowseQuestionsForm } from 'client/components/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

import QuestionList from './QuestionList'

export default ({
  dispatch,
  totalPages,
  activePage,
  setActivePage,
  paginationDisabled,
  setPaginationDisabled,
  remoteData,
  onPageNoChange,
  onScrollUpBtnClick,
  onRemoveUsername,
  browsePageConfig,
  filterByOtherUser,
}) => (
  <>
    <Header
      as="h3"
      icon={<Icon name="search" color="blue" />}
      content={
        <>
          {dict.browseQuestionsPage.header}
          <span
            style={{ visibility: filterByOtherUser ? 'visible' : 'hidden', marginLeft: '15px' }}
          >
            <Label size="large">
              {remoteData.profileUser && remoteData.profileUser.username}
              <Icon name="delete" onClick={onRemoveUsername} />
            </Label>
          </span>
        </>
      }
    />
    <Divider hidden />
    <Message info size="tiny" content={dict.browseQuestionsPage.info.keywords} />
    <Divider hidden />
    <BrowseQuestionsForm
      remoteData={remoteData}
      activePage={activePage}
      setActivePage={setActivePage}
      initialValues={browsePageConfig}
      filterByOtherUser={filterByOtherUser}
    >
      {isSubmitting => {
        /* istanbul ignore next */
        if (isSubmitting !== paginationDisabled) setPaginationDisabled(isSubmitting)
      }}
    </BrowseQuestionsForm>
    <div id="questionListSection">
      <Divider hidden />
      <div style={{ height: '50px' }}>
        <Statistic
          horizontal
          size="tiny"
          label={
            /* istanbul ignore next */
            dict.browseQuestionsPage.list.itemsFoundText(
              remoteData.questions.count,
              filterByOtherUser ? get(remoteData, 'profileUser.username') : null,
              browsePageConfig.filter
            )
          }
          value={formatNumber(remoteData.questions.count)}
        />
      </div>
      {totalPages > 1 && (
        <>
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
          <Divider hidden />
        </>
      )}
      <Divider hidden />
      <QuestionList dispatch={dispatch} remoteData={remoteData} />
      {remoteData.questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden />
          <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
        </>
      )}
    </div>
  </>
)
