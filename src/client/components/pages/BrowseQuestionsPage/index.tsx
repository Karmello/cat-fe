import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Header, Icon, Divider, Pagination } from 'semantic-ui-react'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TStore, TRemoteData } from 'utils/index'
import { BrowseQuestionsForm, QuestionList } from 'client/components/index'
import dict from 'client/components/dictionary'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ dispatch, remoteData }: TProps) => {
  //
  const [activePage, setActivePage] = useState<number>(1)

  const totalPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <Header
        as="h3"
        dividing
        icon={<Icon name="browser" color="blue" />}
        content={dict.browseQuestions}
      />
      <Divider hidden />
      <BrowseQuestionsForm
        dispatch={dispatch}
        remoteData={remoteData}
        activePage={activePage}
        setActivePage={setActivePage}
      />
      {totalPages > 1 && (
        <>
          <Pagination
            defaultActivePage={activePage}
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
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
