import React from 'react'
import { Dispatch } from 'redux'
import { useHistory } from 'react-router-dom'
import { Header, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, PageKey } from 'utils/index'
import { setCurrentQuestionId } from 'client/store/actions'
import { getPageByKey } from 'client/helpers/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentQuestionId: string
}

const QuestionList = ({ dispatch, remoteData, currentQuestionId }: TProps) => {
  //
  const { push } = useHistory()
  const getOnItemClick = (_id: string) => () => dispatch(setCurrentQuestionId(_id))

  return (
    <div style={{ width: '100%' }}>
      {remoteData.questions.data.map((item: IQuestion, i) => {
        //
        const onAvatarClick = () =>
          push(`${getPageByKey(PageKey.ProfilePage).path}?_id=${item.userId}`)

        return (
          <div key={i} style={{ marginTop: '10px' }}>
            <Segment tertiary raised>
              <div style={{ display: 'flex' }}>
                <div style={{ paddingRight: '25px' }}>
                  <UserAvatar
                    customUserId={item.userId}
                    size="M"
                    onClick={
                      Boolean(remoteData.user && remoteData.user.active) ? onAvatarClick : undefined
                    }
                  />
                </div>
                <div
                  id="itemClickableContent"
                  style={{ flex: 1, cursor: 'pointer' }}
                  onClick={getOnItemClick(item._id)}
                >
                  <Header
                    as="h4"
                    style={{ margin: '0 0 10px 0', fontStyle: 'italic' }}
                    content={item.text}
                    dividing
                  />
                  <QuestionStatusArea
                    remoteData={remoteData}
                    currentQuestionId={currentQuestionId}
                    inputData={item}
                  />
                  <Header as="h5" style={{ margin: '2px 0 0 0' }}>
                    <Header.Subheader>
                      {dict.browseQuestionsPage.list.item.creationDateInfo(item.timestamp)}
                      {dict.browseQuestionsPage.list.item.answeredTimesInfo(item.answeredTimes)}
                    </Header.Subheader>
                  </Header>
                </div>
                <div
                  style={{
                    textAlign: 'right',
                    paddingLeft: '25px',
                    textDecoration: 'underline',
                    fontWeight: 'bold',
                  }}
                  onClick={getOnItemClick(item._id)}
                >
                  #{i + 1}
                </div>
              </div>
            </Segment>
          </div>
        )
      })}
    </div>
  )
}

export default QuestionList
