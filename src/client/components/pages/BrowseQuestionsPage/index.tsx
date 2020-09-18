import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Header, Icon, Divider, Pagination, Message, Statistic, Button } from 'semantic-ui-react'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TStore, TRemoteData, BROWSE_PAGE_CONFIG } from 'utils/index'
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

  return (
    <>
      <Header as="h3" icon={<Icon name="search" color="blue" />} content={dict.browseQuestions} />
      <Divider hidden />
      <Message info size="tiny" content={dict.searchQuestionsInfo} />
      <Divider hidden />
      <BrowseQuestionsForm
        dispatch={dispatch}
        remoteData={remoteData}
        activePage={activePage}
        setActivePage={setActivePage}
        initialValues={browsePageConfig}
      />
      <div id="questionListSection">
        <Divider hidden />
        <div style={{ height: '50px' }}>
          <Statistic
            horizontal
            size="tiny"
            label={remoteData.questions.count === 1 ? dict.itemFound : dict.itemsFound}
            value={formatNumber(remoteData.questions.count)}
          />
        </div>
        {totalPages > 1 && (
          <>
            <Pagination
              activePage={activePage}
              totalPages={totalPages}
              onPageChange={(e, data) => {
                setActivePage(Number(data.activePage))
                document.getElementById('hiddenSearchQuestionsButton').click()
              }}
            />
            <Divider hidden />
          </>
        )}
        <Divider hidden />
        <QuestionList dispatch={dispatch} remoteData={remoteData} />
        {remoteData.questions.count > 0 && (
          <>
            <Divider hidden />
            <Button
              floated="right"
              icon="angle double up"
              onClick={() => document.getElementById('questionListSection').scrollIntoView()}
            />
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
