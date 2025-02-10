import { useEffect, useState } from 'react'

import { IQuestion } from 'cat-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { useGetQuestion, useCreateAnswer } from 'client/api'
import { displaySnackBar } from 'client/services'

type ReturnObj = {
  question: IQuestion | null
  isQuestionBeingFetched: boolean
  isQuestionBeingSubmitted: boolean
  isQuestionError: boolean
  handleQuestionSubmission: (formValues: QuestionSubmitFormValues) => void
}

export const useQuestion = (id: string): ReturnObj => {
  const [isQuestionBeingFetched, setIsQuestionBeingFetched] = useState<boolean>(false)
  const [isQuestionBeingSubmitted, setIsQuestionBeingSubmitted] = useState<boolean>(false)
  const [isQuestionError, setIsQuestionError] = useState<boolean>(false)

  const { data, refetch: fetchQuestion } = useGetQuestion({ questionId: id })
  const { mutateAsync: createAnswer } = useCreateAnswer()

  useEffect(() => {
    const run = async () => {
      setIsQuestionError(false)
      setIsQuestionBeingFetched(true)
      const res = await fetchQuestion()
      if (res.isError) {
        handleFetchQuestionError(res.error)
      }
      setIsQuestionBeingFetched(false)
    }
    if (id) {
      run()
    }
  }, [id])

  const question = data?.data?.[0] || null

  const handleQuestionSubmission = async (formValues: QuestionSubmitFormValues) => {
    setIsQuestionBeingSubmitted(true)
    await createAnswer({ questionId: id, formValues })
    const res = await fetchQuestion()
    if (res.isError) {
      handleFetchQuestionError(res.error)
    }
    setIsQuestionBeingSubmitted(false)
  }

  const handleFetchQuestionError = err => {
    setIsQuestionError(true)
    displaySnackBar(err.msg)
  }

  return {
    question,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    isQuestionError,
    handleQuestionSubmission,
  }
}
