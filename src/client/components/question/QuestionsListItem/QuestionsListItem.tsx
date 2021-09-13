import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TRemoteData, TStore, AccountStatus } from 'utils/index'
import { UserAvatar } from 'client/components/index'

type TProps = {
  currentAccountStatus: AccountStatus
  remoteData: TRemoteData
  index: number
  activePage: number
  animationDelay: number
  item: IQuestion
  onItemClick: () => void
  onAvatarClick: () => void
}

const QuestionsListItem = (props: TProps) => {
  //
  const {
    currentAccountStatus,
    remoteData,
    index,
    activePage,
    animationDelay,
    item,
    onItemClick,
    onAvatarClick,
  } = props

  if (!item.ui) {
    item.ui = { no: index + 1 + (activePage - 1) * READ_QUESTIONS_MAX, visible: false }
  }

  const [visible, setVisibility] = useState<boolean>(item.ui.visible || false)

  useEffect(() => {
    if (!visible) {
      setTimeout(() => {
        item.ui.no = index + 1 + (activePage - 1) * READ_QUESTIONS_MAX
        item.ui.visible = true
        setVisibility(true)
      }, index * animationDelay)
    }
  }, [index, visible, remoteData.questions.data])

  return (
    <Transition visible={visible} animation="glow" duration={animationDelay}>
      <Segment basic style={{ height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ paddingRight: '15px' }}>
            <UserAvatar
              customUserId={item.creatorId}
              size="S"
              onClick={currentAccountStatus !== AccountStatus.UNKNOWN ? onAvatarClick : onItemClick}
            />
          </div>
          <div style={{ flex: 1 }}>
            <Header as="h4" style={{ margin: 0, fontStyle: 'italic' }} content={item.text} />
          </div>
        </div>
      </Segment>
    </Transition>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  remoteData: store.remoteData,
}))(QuestionsListItem)
