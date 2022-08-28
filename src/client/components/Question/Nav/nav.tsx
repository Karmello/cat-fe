import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Grid } from 'semantic-ui-react'

import { IQuestion, READ_QUESTIONS_MAX } from 'atw-shared/utils'
import { Direction, ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'

import { useStoreData, useCurrentQuestionContext, useGetQuestion } from 'client/hooks'

type Props = {
  currentQuestions: {
    count: number
    data: IQuestion[]
  }
}

const Nav = ({ currentQuestions }: Props) => {
  const {
    modal: {
      [ModalName.QuestionModal]: { questionId, questionNo },
    },
  } = useStoreData()

  const { t } = useTranslation()
  const { isFetching } = useGetQuestion()
  const { isSubmitting } = useCurrentQuestionContext()
  const dispatch = useDispatch()

  if (!currentQuestions || currentQuestions.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isFetching || isSubmitting) return

    document.getElementById('submit-form-clear-btn')?.click()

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

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group>
        <Button icon="left chevron" onClick={onNavPrevClick} />
        <Button active>
          {t('question.nav.info', { current: questionNo, total: READ_QUESTIONS_MAX })}
        </Button>
        <Button icon="right chevron" onClick={onNavNextClick} />
      </Button.Group>
    </Grid.Column>
  )
}

export default Nav
