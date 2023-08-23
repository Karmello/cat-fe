import { Divider } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PageKey } from 'client/utils'
import { SectionContainer, QuestionModal } from 'client/components'
import { useGetQuestionCategories, useCreateQuestion } from 'client/api'
import { useAppContext, useModalDialogContext } from 'client/hooks'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import NewQuestionForm from './NewQuestionForm/new-question-form'

const CreateQuestionPage = () => {
  const { i18n } = useTranslation()

  const { showQuestionModal, toggleNoAccessModal, toggleQuestionModal } =
    useModalDialogContext()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const {
    data: questionData,
    mutateAsync: createQuestion,
    isLoading: isCreatingQuestion,
  } = useCreateQuestion()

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
          toggleQuestionModal(true)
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
      toggleNoAccessModal(true)
    }
  }

  return (
    <>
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
      {showQuestionModal && (
        <QuestionModal
          questionId={questionData?.question._id.toString()}
          isFetching={isCreatingQuestion}
        />
      )}
    </>
  )
}

export default CreateQuestionPage
