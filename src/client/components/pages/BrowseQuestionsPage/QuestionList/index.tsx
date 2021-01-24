import React from 'react'
import { Dispatch } from 'redux'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData, PageKey, ModalName } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { navigateTo } from 'client/helpers/index'

import QuestionListItem from './QuestionListItem'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentQuestionId: string
}

let counter = 0

const QuestionList = ({ dispatch, remoteData, currentQuestionId }: TProps) => {
  //
  counter += 1

  return (
    <div style={{ width: '100%' }}>
      {remoteData.questions.data.map((item: IQuestion, i) => {
        //
        const onItemClick = () => dispatch(toggleModal(ModalName.QuestionModal, true, item._id))
        const onAvatarClick = () => navigateTo(PageKey.ProfilePage, { _id: item.userId })

        return (
          <div key={counter + '_' + i} style={{ marginTop: '10px' }}>
            <QuestionListItem
              index={i}
              remoteData={remoteData}
              currentQuestionId={currentQuestionId}
              item={item}
              onItemClick={onItemClick}
              onAvatarClick={onAvatarClick}
            />
          </div>
        )
      })}
    </div>
  )
}

export default QuestionList
