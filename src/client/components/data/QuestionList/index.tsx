import React, { useState } from 'react'
import { Dispatch } from 'redux'
import { useHistory } from 'react-router-dom'
import { Grid, Header } from 'semantic-ui-react'

import { setCurrentQuestionId } from 'client/store/actions'
import { getPageByKey } from 'client/helpers/index'
import { UserAvatar } from 'client/components/index'
import { TRemoteData, PageKey } from 'utils/index'

import dict from './dictionary'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const QuestionList = ({ dispatch, remoteData }: TProps) => {
  //
  const [selectedItemIndex, setSelectedItemIndex] = useState(-1)

  const { push } = useHistory()

  const onItemClick = (index: number, _id: string) => {
    setSelectedItemIndex(index)
    dispatch(setCurrentQuestionId(_id))
  }

  return (
    <div style={{ width: '100%' }}>
      {remoteData.questions.data.map((item, i) => {
        const onAvatarClick = () =>
          push(`${getPageByKey(PageKey.ProfilePage).path}?_id=${item.userId}`)
        return (
          <div>
            <Grid stackable>
              <Grid.Row columns={2}>
                <Grid.Column width={3}>
                  <UserAvatar
                    customUserId={item.userId}
                    size="M"
                    onClick={Boolean(remoteData.user) ? onAvatarClick : undefined}
                  />
                </Grid.Column>
                <Grid.Column width={13}>
                  <div style={{ cursor: 'pointer' }} onClick={() => onItemClick(i, item._id)}>
                    <Header as="h4">
                      <Header as="h4" dividing>
                        {item.text}
                      </Header>
                      <Header.Subheader>
                        {dict.table.content.getCreationDateInfo(item.timestamp)}
                      </Header.Subheader>
                      <Header.Subheader>
                        {dict.table.content.getAnsweredTimesInfo(item.answeredTimes)}
                      </Header.Subheader>
                    </Header>
                  </div>
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </div>
        )
      })}
    </div>
  )
}

export default QuestionList
