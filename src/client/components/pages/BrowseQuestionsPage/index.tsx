import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'

import {
  Header,
  Icon,
  Divider,
  Pagination,
  Message,
  Statistic,
  Button,
  Dropdown,
} from 'semantic-ui-react'

import {
  TStore,
  TRemoteData,
  BROWSE_PAGE_CONFIG,
  SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS,
} from 'utils/index'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { BrowseQuestionsForm } from 'client/components/index'
import { getLocalItem, formatNumber } from 'client/helpers/index'
import dict from 'client/components/dictionary'

import QuestionList from './QuestionList'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ dispatch, remoteData }: TProps) => {
  //
  const browsePageConfig = JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG))
  const totalPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  const [activePage, setActivePage] = useState<number>(
    (browsePageConfig && browsePageConfig.activePage) || 1
  )

  const [paginationDisabled, setPaginationDisabled] = useState<boolean>(false)

  /* istanbul ignore next */
  const onPageNoChange = activePage => {
    setActivePage(Number(activePage))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  /* istanbul ignore next */
  const onScrollUpBtnClick = () => document.getElementById('questionListSection').scrollIntoView()

  return (
    <>
      <Header as="h3" icon={<Icon name="search" color="blue" />} content={dict.browseQuestions} />
      <Divider hidden />
      <Message info size="tiny" content={dict.searchQuestionsInfo} />
      <Divider hidden />
      <BrowseQuestionsForm
        remoteData={remoteData}
        activePage={activePage}
        setActivePage={setActivePage}
        initialValues={browsePageConfig}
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
              remoteData.questions.count === 1 ? dict.itemFound : dict.itemsFound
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
                  text={dict.get.pageNo(activePage)}
                  style={{
                    border: 'none',
                    borderRight: '1px solid lightgray',
                    borderRadius: 0,
                  }}
                  icon={null}
                  search
                  selection
                  compact
                  placeholder={dict.select}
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
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
  })
)(BrowseQuestionsPage)
