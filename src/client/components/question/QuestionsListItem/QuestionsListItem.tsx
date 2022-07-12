import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion, AccountStatus } from 'shared/utils/index'
import { TRemoteData, TStore } from 'utils/index'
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
  const { currentAccountStatus, remoteData, index, animationDelay, item, onItemClick, onAvatarClick } = props

  const [visible, setVisibility] = useState<boolean>(false)

  useEffect(() => {
    if (!visible) {
      setTimeout(() => {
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
              customUserId={item.creatorId.toString()}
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
