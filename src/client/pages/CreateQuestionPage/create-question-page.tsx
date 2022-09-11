import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'

import { MIN_NUM_OF_ANSWERS } from 'atw-shared/utils'
import { PageKey, ModalName } from 'client/utils'
import { SectionContainer } from 'client/components'
import { toggleModal, setNewQuestion } from 'client/store/actions'
import { useCreateQuestion } from 'client/api'
import { useSnackBar, useAppForm } from 'client/hooks'
import { isAccountFull } from 'client/hooks/useStoreData'

import NewQuestionForm from './new-question-form'
import PreviewForm from './preview-form'
import { Provider, useContext } from './context'

const CreateQuestionPage = () => {
  const { displaySnackBar } = useSnackBar()
  const { setCurrentViewNum, setCurrentNumOfAnswers } = useContext()
  const dispatch = useDispatch()
  const { getCreateQuestionInitialValues } = useAppForm()

  useEffect(() => {
    return () => {
      dispatch(setNewQuestion(null))
    }
  }, [])

  const { mutateAsync: createQuestion } = useCreateQuestion({
    onSuccess: data => {
      setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
      setCurrentViewNum(1)
      dispatch(setNewQuestion(data.question))
      dispatch(toggleModal(ModalName.QuestionModal, true, data.question._id.toString()))

      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
      setCurrentViewNum(1)

      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const defaultValues = getCreateQuestionInitialValues()

  const form = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const handleCreateQuestion = async () => {
    if (isAccountFull()) {
      const values = form.getValues()
      return createQuestion(values).then(() => {
        form.reset()
      })
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  return (
    <SectionContainer name={PageKey.CreateQuestionPage}>
      <NewQuestionForm form={form} />
      <PreviewForm
        handleCreateQuestion={handleCreateQuestion}
        newQuestionValues={form.getValues()}
      />
      <Divider hidden section />
    </SectionContainer>
  )
}

const WithContext = () => (
  <Provider>
    <CreateQuestionPage />
  </Provider>
)

export default WithContext
