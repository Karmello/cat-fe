import React from 'react'
import { Dispatch } from 'redux'
import { Placeholder, Divider, Button } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS, TRemoteData, PageKey, ModalName } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { navigateTo } from 'client/helpers/index'

import QuestionListItem from './QuestionListItem/QuestionListItem'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentQuestionId: string
  paginationDisabled: boolean
  onScrollUpBtnClick: () => void
}

const QuestionList = ({
  dispatch,
  remoteData,
  currentQuestionId,
  paginationDisabled,
  onScrollUpBtnClick,
}: TProps) => {
  //
  return (
    <>
      {paginationDisabled ? (
        <div style={{ height: '30px' }}>
          <Placeholder fluid>
            <Placeholder.Line />
          </Placeholder>
        </div>
      ) : (
        <Divider hidden />
      )}
      <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'center' }}>
        {remoteData.questions.data.map((item: IQuestion, i) => {
          //
          const onItemClick = () => dispatch(toggleModal(ModalName.QuestionModal, true, item._id))
          const onAvatarClick = () => navigateTo(PageKey.ProfilePage, { _id: item.userId })

          return (
            <div
              key={item._id}
              style={{
                flexGrow: 1,
                flexBasis: '33%',
                minWidth: '250px',
                maxWidth: '425px',
                padding: '5px',
              }}
            >
              <div style={{ cursor: 'pointer', height: '100%' }} onClick={onItemClick}>
                <QuestionListItem
                  index={i}
                  remoteData={remoteData}
                  currentQuestionId={currentQuestionId}
                  item={item}
                  onItemClick={onItemClick}
                  onAvatarClick={onAvatarClick}
                />
              </div>
            </div>
          )
        })}
      </div>
      {remoteData.questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden />
          <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
        </>
      )}
    </>
  )
}

export default QuestionList
