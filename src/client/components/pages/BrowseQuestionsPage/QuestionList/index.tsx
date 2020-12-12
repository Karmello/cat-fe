import React from 'react'
import { Dispatch } from 'redux'
import { useHistory } from 'react-router-dom'
import { Grid, Header, Divider } from 'semantic-ui-react'

import { TRemoteData, PageKey } from 'utils/index'
import { setCurrentQuestionId } from 'client/store/actions'
import { getPageByKey } from 'client/helpers/index'
import { UserAvatar } from 'client/components/index'
import dict from 'client/components/dictionary'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const QuestionList = ({ dispatch, remoteData }: TProps) => {
  //
  const { push } = useHistory()

  const getOnItemClick = (_id: string) => () => dispatch(setCurrentQuestionId(_id))

  return (
    <div style={{ width: '100%' }}>
      {remoteData.questions.data.map((item, i) => {
        const onAvatarClick = () =>
          push(`${getPageByKey(PageKey.ProfilePage).path}?_id=${item.userId}`)
        return (
          <div key={i}>
            <Grid stackable>
              <Grid.Row columns={2}>
                <Grid.Column width={3} verticalAlign="middle">
                  <UserAvatar
                    customUserId={item.userId}
                    sex={remoteData.user.sex}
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
                      <p style={{ marginBottom: '8px' }}>
                        #{i + 1} | {item.text}
                      </p>
                      <Header.Subheader>
                        {dict.get.creationDateInfo(item.timestamp)}
                      </Header.Subheader>
                      <Header.Subheader>
                        {dict.get.answeredTimesInfo(item.answeredTimes)}
                      </Header.Subheader>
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
