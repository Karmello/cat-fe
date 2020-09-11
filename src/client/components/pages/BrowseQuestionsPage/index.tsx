import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Header, Icon, Divider, Pagination, Message, Statistic, Button } from 'semantic-ui-react'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TStore, TRemoteData, BROWSE_PAGE_CONFIG } from 'utils/index'
import { BrowseQuestionsForm, QuestionList } from 'client/components/index'
import { getLocalItem } from 'client/helpers/index'
import dict from 'client/components/dictionary'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ dispatch, remoteData }: TProps) => {
  //
  const browsePageConfig = JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG))

  const [activePage, setActivePage] = useState<number>(browsePageConfig.activePage || 1)
  const [itemsFound, setItemsFound] = useState<number>(-1)

  const totalPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <Header
        as="h3"
        dividing
        icon={<Icon name="browser" color="blue" />}
        content={dict.browseQuestions}
      />
      <Message info size="tiny" content={dict.searchQuestionsInfo} />
      <Divider hidden />
      <BrowseQuestionsForm
        dispatch={dispatch}
        remoteData={remoteData}
        activePage={activePage}
        setActivePage={setActivePage}
        setItemsFound={setItemsFound}
        initialValues={browsePageConfig}
      />
      <div id="questionListSection">
        <Divider hidden />
        {itemsFound > -1 && (
          <div style={{ height: '50px' }}>
            <Statistic
              horizontal
              size="small"
              label={itemsFound === 1 ? dict.itemFound : dict.itemsFound}
              value={itemsFound}
            />
          </div>
        )}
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
        {remoteData.questions.count > 0 && (
          <>
            <Divider hidden />
            <Button floated="right" icon="angle double up" onClick={() => window.scrollTo(0, 0)} />
          </>
        )}
      </div>
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
