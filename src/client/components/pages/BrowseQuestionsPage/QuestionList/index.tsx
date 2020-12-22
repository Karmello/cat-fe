import React from 'react'
import { Dispatch } from 'redux'
import { useHistory } from 'react-router-dom'
import { Grid, Header, Divider } from 'semantic-ui-react'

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
          <div key={i}>
            <Grid stackable>
              <Grid.Row columns={2}>
                <Grid.Column width={3} verticalAlign="middle">
                  <UserAvatar
                    customUserId={item.userId}
                    size="M"
                    onClick={
                      Boolean(remoteData.user && remoteData.user.active) ? onAvatarClick : undefined
                    }
                  />
                </Grid.Column>
                <Grid.Column width={13} verticalAlign="middle">
                  <div
                    id="itemContent"
                    style={{ cursor: 'pointer' }}
                    onClick={getOnItemClick(item._id)}
                  >
                    <Header as="h4">
                      <div style={{ display: 'flex' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontStyle: 'italic', marginBottom: '8px' }}>
                            {item.text}
                          </div>
                          <Header.Subheader>
                            {dict.browseQuestionsPage.list.item.creationDateInfo(item.timestamp)}
                          </Header.Subheader>
                          <Header.Subheader>
                            {dict.browseQuestionsPage.list.item.answeredTimesInfo(
                              item.answeredTimes
                            )}
                          </Header.Subheader>
                          <QuestionStatusArea
                            remoteData={remoteData}
                            currentQuestionId={currentQuestionId}
                            inputData={item}
                          />
                        </div>
                        <div
                          style={{
                            textAlign: 'right',
                            marginLeft: '25px',
                            textDecoration: 'underline',
                            color: 'lightgray',
                          }}
                        >
                          #{i + 1}
                        </div>
                      </div>
                    </Header>
                  </div>
                </Grid.Column>
              </Grid.Row>
            </Grid>
            {i < remoteData.questions.data.length - 1 && <Divider />}
          </div>
        )
      })}
    </div>
  )
}

export default QuestionList
