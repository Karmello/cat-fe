import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'

import { PageKey, ModalName, State } from 'client/utils'
import { SectionContainer } from 'client/components'
import { toggleModal, setNewQuestion } from 'client/store/actions'
import { useGetQuestionCategories, useCreateQuestion } from 'client/api'
import { useSnackBar, useAppForm, useStoreData } from 'client/hooks'

import NewQuestionForm from './NewQuestionForm/new-question-form'
import PreviewForm from './PreviewForm/preview-form'

const CreateQuestionPage = () => {
  const [visibleForm, setVisibleForm] = useState<'NEW_QUESTION_FORM' | 'PREVIEW_FORM'>(
    'NEW_QUESTION_FORM'
  )
  const { displaySnackBar } = useSnackBar()
  const dispatch = useDispatch()
  const { getCreateQuestionInitialValues } = useAppForm()
  const { isAccountFull } = useStoreData()
  const { accountStatus } = useSelector((state: State) => state.app)

  const { mutateAsync: createQuestion, isLoading: isCreatingQuestion } =
    useCreateQuestion({
      onSuccess: data => {
        setVisibleForm('NEW_QUESTION_FORM')
        dispatch(setNewQuestion(data.question))
        dispatch(toggleModal(ModalName.QuestionModal, true, data.question._id.toString()))

        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      onError: err => {
        setVisibleForm('NEW_QUESTION_FORM')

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

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          form.setError('categories', {
            message: err.msg.text,
          })
        }
      },
    }
  )

  useEffect(() => {
    return () => {
      dispatch(setNewQuestion(null))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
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
      {visibleForm === 'NEW_QUESTION_FORM' && (
        <NewQuestionForm
          form={form}
          onSubmit={() => {
            window.scrollTo(0, 0)
            setVisibleForm('PREVIEW_FORM')
          }}
          isFetchingCategories={isFetchingCategories}
          categories={categories}
        />
      )}
      {visibleForm === 'PREVIEW_FORM' && (
        <PreviewForm
          form={form}
          onGoBack={() => {
            window.scrollTo(0, 0)
            setVisibleForm('NEW_QUESTION_FORM')
          }}
          handleCreateQuestion={handleCreateQuestion}
          isLoading={isCreatingQuestion}
        />
      )}
      <Divider hidden section />
    </SectionContainer>
  )
}

export default CreateQuestionPage
