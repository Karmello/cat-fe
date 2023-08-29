import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PageKey } from 'client/utils'
import { QuestionModal } from 'client/components'
import { SectionContainer } from 'client/ui-building-blocks'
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
    reset: resetQuestionData,
    mutateAsync: createQuestion,
    isLoading: isCreatingQuestion,
  } = useCreateQuestion()

  useEffect(() => {
    const callback = () => {
      resetQuestionData()
    }
    window.addEventListener('popstate', callback)
    return () => {
      window.removeEventListener('popstate', callback)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
      </SectionContainer>
      {showQuestionModal && (
        <QuestionModal questionId={questionData?.question._id.toString()} />
      )}
    </>
  )
}

export default CreateQuestionPage
