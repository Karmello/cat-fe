import { useDispatch } from 'react-redux'
import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PageKey, ModalName } from 'client/utils'
import { SectionContainer } from 'client/components'
import { toggleModal } from 'client/store/actions'
import { useGetQuestionCategories, useCreateQuestion } from 'client/api'
import { useAppContext } from 'client/hooks'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import NewQuestionForm from './NewQuestionForm/new-question-form'

const CreateQuestionPage = () => {
  const { i18n } = useTranslation()
  const dispatch = useDispatch()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { mutateAsync: createQuestion, isLoading: isCreatingQuestion } =
    useCreateQuestion()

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

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
      const values = form.getValues()
      return createQuestion(values)
        .then(data => {
          form.reset()
          window.scrollTo(0, 0)
          dispatch(
            toggleModal(ModalName.QuestionModal, true, data.question._id.toString())
          )
          if (data?.msg) {
            displaySnackBar(data.msg)
          }
        })
        .catch(err => {
          if (err?.msg) {
            displaySnackBar(err.msg)
          }
        })
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  return (
    <SectionContainer name={PageKey.CreateQuestionPage}>
      <NewQuestionForm
        form={form}
        onSubmit={() => {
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
