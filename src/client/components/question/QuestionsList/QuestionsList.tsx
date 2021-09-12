import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Placeholder, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { PageKey, ModalName, TStore, FormName } from 'utils/index'
import { TBrowseQuestionsFormValues } from 'utils/index'
import { toggleModal } from 'client/store/actions/index'
import { navigateTo } from 'client/helpers/index'
import { QuestionsListItem } from 'client/components/index'

type TProps = {
  questions: { count: number; data: IQuestion[] }
  browseQuestionsForm: TBrowseQuestionsFormValues
  activePage: number
  paginationDisabled: boolean
}

const QuestionsList = ({
  questions,
  browseQuestionsForm,
  activePage,
  paginationDisabled,
}: TProps) => {
  //
  const dispatch = useDispatch()

  return (
    <div>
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
                maxWidth: '500px',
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
    </div>
  )
}

export default connect((store: TStore) => ({
  questions: store.remoteData.questions,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionsList)
