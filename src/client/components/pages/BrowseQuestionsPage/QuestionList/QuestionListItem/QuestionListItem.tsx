import React, { useEffect, useState } from 'react'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, QUESTION_LIST_ITEM_SHOW_DELAY } from 'utils/index'
import { UserAvatar, QuestionStatusArea, MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  index: number
  remoteData: TRemoteData
  currentQuestionId: string
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

export default (props: TProps) => {
  //
  const { index, remoteData, currentQuestionId, item, onItemClick, onAvatarClick } = props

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
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.creationDateInfo(item.timestamp)}
              </Header.Subheader>
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.answeredTimesInfo(item.answeredTimes)}
              </Header.Subheader>
              <MyDivider />
              <QuestionStatusArea
                remoteData={remoteData}
                currentQuestionId={currentQuestionId}
                inputData={item}
              />
            </Header>
          </div>
          <div style={{ paddingLeft: '15px' }}>
            <UserAvatar
              customUserId={item.userId}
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
