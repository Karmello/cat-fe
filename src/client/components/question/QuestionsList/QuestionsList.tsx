import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Placeholder, Divider, Button } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TBrowseQuestionsFormValues } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { navigateTo } from 'client/helpers/index'
import { QuestionsListItem } from 'client/components/index'

import {
  SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS,
  PageKey,
  ModalName,
  TStore,
  FormName,
} from 'utils/index'

type TProps = {
  questions: { count: number; data: IQuestion[] }
  browseQuestionsForm: TBrowseQuestionsFormValues
  activePage: number
  paginationDisabled: boolean
  onScrollUpBtnClick: () => void
}

const QuestionsList = ({
  questions,
  browseQuestionsForm,
  activePage,
  paginationDisabled,
  onScrollUpBtnClick,
}: TProps) => {
  //
  const dispatch = useDispatch()

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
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
        {questions.data.map((item: IQuestion, i) => {
          //
          const onItemClick = () =>
            !paginationDisabled && dispatch(toggleModal(ModalName.QuestionModal, true, item._id))

          const onAvatarClick = () =>
            !paginationDisabled && navigateTo(PageKey.ProfilePage, { _id: item.creatorId })

          let key = `${browseQuestionsForm.filter}_${item._id}`
          if (browseQuestionsForm.userFilter) key += `_${browseQuestionsForm.userFilter._id}`

          return (
            <div
              key={key}
              style={{
                flexGrow: 1,
                flexBasis: '33%',
                minWidth: '300px',
                // maxWidth: '350px',
                padding: '5px',
              }}
            >
              <div style={{ cursor: 'pointer', height: '100%' }} onClick={onItemClick}>
                <QuestionsListItem
                  index={i}
                  activePage={activePage}
                  item={item}
                  onItemClick={onItemClick}
                  onAvatarClick={onAvatarClick}
                />
              </div>
            </div>
          )
        })}
      </div>
      {questions.count >= SCROLL_UP_BTN_LIST_MIN_NUM_OF_ITEMS && (
        <>
          <Divider hidden />
          <Button floated="right" icon="angle double up" onClick={onScrollUpBtnClick} />
        </>
      )}
    </div>
  )
}

export default connect((store: TStore) => ({
  questions: store.remoteData.questions,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionsList)
