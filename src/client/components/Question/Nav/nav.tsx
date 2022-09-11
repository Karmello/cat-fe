import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Grid } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { Direction, ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'

import { useStoreData } from 'client/hooks'

type Props = {
  currentQuestions: {
    count: number
    data: IQuestion[]
  }
  isBlocked: boolean
}

const Nav = ({ currentQuestions, isBlocked }: Props) => {
  const { modal } = useStoreData()
  const { t } = useTranslation()
  const dispatch = useDispatch()

  if (!currentQuestions || currentQuestions.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isBlocked) return

    document.getElementById('submit-form-reset-btn')?.click()

    const { questionId, questionNo } = modal.QUESTION_MODAL

    const currentIndex = currentQuestions.data.findIndex(q => q._id === questionId)
    let newIndex: number, newNo: number

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = questionNo - 1
      } else {
        newIndex = currentQuestions.data.length - 1
        newNo = questionNo + currentQuestions.data.length - 1
      }
    } else {
      if (currentIndex < currentQuestions.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = questionNo + 1
      } else {
        newIndex = 0
        newNo = questionNo - currentQuestions.data.length + 1
      }
    }

    dispatch(
      toggleModal(
        ModalName.QuestionModal,
        true,
        currentQuestions.data[newIndex]._id.toString(),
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

  const current =
    currentQuestions.data.findIndex(q => q._id === modal.QUESTION_MODAL.questionId) + 1
  const total = currentQuestions.data.length

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group>
        <Button id="question-nav-prev" icon="left chevron" onClick={onNavPrevClick} />
        <Button active>{t('question.nav.info', { current, total })}</Button>
        <Button id="question-nav-next" icon="right chevron" onClick={onNavNextClick} />
      </Button.Group>
    </Grid.Column>
  )
}

export default Nav
