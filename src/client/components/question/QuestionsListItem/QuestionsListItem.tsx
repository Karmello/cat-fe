import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, TStore, QUESTION_LIST_ITEM_SHOW_DELAY } from 'utils/index'
import { UserAvatar, QuestionStatusIcons, MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  remoteData: TRemoteData
  index: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const QuestionsListItem = (props: TProps) => {
  //
  const { index, remoteData, item, onItemClick, onAvatarClick } = props

  const [visible, setVisibility] = useState<boolean>(
    (remoteData.questions.data[index] as any).visible || false
  )

  useEffect(() => {
    if (!visible) {
      setTimeout(() => {
        ;(remoteData.questions.data[index] as any).visible = true
        setVisibility(true)
      }, index * QUESTION_LIST_ITEM_SHOW_DELAY)
    }
  }, [index, visible, remoteData.questions.data])

  return (
    <Transition visible={visible} animation="glow" duration={QUESTION_LIST_ITEM_SHOW_DELAY}>
      <Segment raised secondary style={{ height: '100%' }}>
        <Header as="h4" style={{ margin: 0, fontStyle: 'italic' }} content={item.text} />
        <MyDivider />
        <div style={{ display: 'flex' }}>
          <div style={{ flex: 1 }}>
            <Header as="h5">
              <Header.Subheader style={{ fontWeight: 'bold' }}>#{index + 1}</Header.Subheader>
              <MyDivider />
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.creationDateInfo(item.createdAt)}
              </Header.Subheader>
              <MyDivider />
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.answeredTimesInfo(
                  item.answersCollection.length
                )}
              </Header.Subheader>
              <MyDivider />
              <QuestionStatusIcons
                inputData={item}
                isFollowedByAuthUser={item.meta.isFollowedByAuthUser}
              />
            </Header>
          </div>
          <div style={{ paddingLeft: '15px' }}>
            <UserAvatar
              customUserId={item.creatorId}
              size="M"
              onClick={
                Boolean(remoteData.user && remoteData.user.active) ? onAvatarClick : onItemClick
              }
            />
          </div>
        </div>
      </Segment>
    </Transition>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(QuestionsListItem)
