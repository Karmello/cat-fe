import React, { useEffect, useState } from 'react'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, QUESTION_LIST_ITEM_SHOW_DELAY } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  index: number
  remoteData: TRemoteData
  currentQuestionId: string
  item: IQuestion
  onItemClick: () => any
  onAvatarClick: () => void
}

export default (props: TProps) => {
  //
  const { index, remoteData, currentQuestionId, item, onAvatarClick, onItemClick } = props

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
      <Segment raised secondary>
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
            style={{ flex: 1, cursor: 'pointer', backgroundColor: 'transparent' }}
            onClick={onItemClick}
          >
            <Header as="h5" style={{ margin: '0 0 5px 0' }} dividing>
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.creationDateInfo(item.timestamp)}
                {dict.browseQuestionsPage.list.item.answeredTimesInfo(item.answeredTimes)}
              </Header.Subheader>
            </Header>
            <Header
              as="h4"
              style={{ margin: '0 0 10px 0', fontStyle: 'italic' }}
              content={item.text}
            />
            <QuestionStatusArea
              remoteData={remoteData}
              currentQuestionId={currentQuestionId}
              inputData={item}
            />
          </div>
          <div
            style={{
              textAlign: 'right',
              paddingLeft: '25px',
              cursor: 'pointer',
            }}
            onClick={onItemClick}
          >
            #{index + 1}
          </div>
        </div>
      </Segment>
    </Transition>
  )
}
