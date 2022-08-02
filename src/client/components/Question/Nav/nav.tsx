import { useDispatch } from 'react-redux'
import { Button, Grid } from 'semantic-ui-react'

import { Direction, ModalName } from 'client/utils'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import { toggleModal } from 'client/store/actions'

const Nav = () => {
  const {
    api: { questions },
    modal: {
      [ModalName.QuestionModal]: { questionId, questionNo },
    },
  } = useStoreData()

  const { isLoading, isContextMenuLoading, isSubmitting } = useCurrentQuestionContext()
  const dispatch = useDispatch()

  if (questions.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isLoading || isContextMenuLoading || isSubmitting) return

    document.getElementById('submit-form-clear-btn')?.click()

    const currentIndex = questions.data.findIndex(q => q._id === questionId)
    let newIndex: number, newNo: number

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = questionNo - 1
      } else {
        newIndex = questions.data.length - 1
        newNo = questionNo + questions.data.length - 1
      }
    } else {
      if (currentIndex < questions.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = questionNo + 1
      } else {
        newIndex = 0
        newNo = questionNo - questions.data.length + 1
      }
    }

    dispatch(
      toggleModal(
        ModalName.QuestionModal,
        true,
        questions.data[newIndex]._id.toString(),
        newNo
      )
    )
  }

  const onNavPrevClick = () => {
    onNavigate(Direction.Prev)
  }

  const onNavNextClick = () => {
    onNavigate(Direction.Next)
  }

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group>
        <Button icon="left chevron" onClick={onNavPrevClick} />
        <Button.Or text={questionNo} />
        <Button icon="right chevron" onClick={onNavNextClick} />
      </Button.Group>
    </Grid.Column>
  )
}

export default Nav
