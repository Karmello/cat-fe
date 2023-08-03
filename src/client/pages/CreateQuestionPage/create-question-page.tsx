import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PageKey, ModalName, State } from 'client/utils'
import { SectionContainer } from 'client/components'
import { toggleModal, setNewQuestion } from 'client/store/actions'
import { useGetQuestionCategories, useCreateQuestion } from 'client/api'
import { useSnackBar, useAppForm, useStoreData } from 'client/hooks'

import NewQuestionForm from './NewQuestionForm/new-question-form'

const CreateQuestionPage = () => {
  const { i18n } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const dispatch = useDispatch()
  const { getCreateQuestionInitialValues } = useAppForm()
  const { isAccountFull } = useStoreData()
  const { accountStatus } = useSelector((state: State) => state.app)

  const { mutateAsync: createQuestion, isLoading: isCreatingQuestion } =
    useCreateQuestion({
      onSuccess: data => {
        dispatch(setNewQuestion(data.question))
        dispatch(toggleModal(ModalName.QuestionModal, true, data.question._id.toString()))

        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      onError: err => {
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
      return createQuestion(values).then(
        () => {
          form.reset()
        },
        () => null
      )
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  console.log(i18n.language)

  return (
    <SectionContainer name={PageKey.CreateQuestionPage}>
      <NewQuestionForm
        form={form}
        onSubmit={() => {
          window.scrollTo(0, 0)
          handleCreateQuestion()
        }}
        isCreatingQuestion={isCreatingQuestion}
        isFetchingCategories={isFetchingCategories}
        categories={categories ? categories[i18n.language.toLowerCase()] : []}
      />
      <Divider hidden section />
    </SectionContainer>
  )
}

export default CreateQuestionPage
