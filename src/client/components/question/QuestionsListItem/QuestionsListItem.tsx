import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Header, Segment, Transition } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TRemoteData, TStore, QUESTION_LIST_ITEM_SHOW_DELAY, AccountStatus } from 'utils/index'
import { UserAvatar, MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  currentAccountStatus: AccountStatus
  remoteData: TRemoteData
  index: number
  activePage: number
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
    item,
    onItemClick,
    onAvatarClick,
  } = props

  if (!item.ui) item.ui = { no: index + 1 + (activePage - 1) * READ_QUESTIONS_MAX, visible: false }

  const [visible, setVisibility] = useState<boolean>(item.ui.visible || false)

  useEffect(() => {
    if (!visible) {
      setTimeout(() => {
        item.ui.no = index + 1 + (activePage - 1) * READ_QUESTIONS_MAX
        item.ui.visible = true
        setVisibility(true)
      }, index * QUESTION_LIST_ITEM_SHOW_DELAY)
    }
  }, [index, visible, remoteData.questions.data])

  return (
    <Transition visible={visible} animation="glow" duration={QUESTION_LIST_ITEM_SHOW_DELAY}>
      <Segment raised secondary style={{ height: '100%' }}>
        <Header as="h5">
          <Header.Subheader style={{ fontWeight: 'bold' }}>#{item.ui.no}</Header.Subheader>
        </Header>
        <Header as="h4" style={{ margin: 0, fontStyle: 'italic' }} content={item.text} />
        <MyDivider />
        <div style={{ display: 'flex' }}>
          <div style={{ flex: 1 }}>
            <Header as="h5">
              <MyDivider />
              <Header.Subheader style={{ fontWeight: 'bold' }}>
                {dict.browseQuestionsPage.list.item.creationDateInfo(item.createdAt)}
              </Header.Subheader>
            </Header>
          </div>
          <div style={{ paddingLeft: '15px' }}>
            <UserAvatar
              customUserId={item.creatorId}
              size="M"
              onClick={currentAccountStatus !== AccountStatus.UNKNOWN ? onAvatarClick : onItemClick}
            />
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
