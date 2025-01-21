import { useEffect, useState } from 'react'

import { IQuestion } from 'cat-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { useGetQuestion, useCreateAnswer } from 'client/api'

type ReturnObj = {
  question: IQuestion | null
  isQuestionBeingFetched: boolean
  isQuestionBeingSubmitted: boolean
  handleQuestionSubmission: (formValues: QuestionSubmitFormValues) => void
}

export const useQuestion = (id: string): ReturnObj => {
  const [isQuestionBeingFetched, setIsQuestionBeingFetched] = useState<boolean>(false)
  const [isQuestionBeingSubmitted, setIsQuestionBeingSubmitted] = useState<boolean>(false)

  const { data, refetch: fetchQuestion } = useGetQuestion({ questionId: id })
  const { mutateAsync: createAnswer } = useCreateAnswer()

  useEffect(() => {
    const run = async () => {
      setIsQuestionBeingFetched(true)
      await fetchQuestion()
      setIsQuestionBeingFetched(false)
    }
    if (id) {
      run()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const question = data?.data?.[0] || null

  const handleQuestionSubmission = async (formValues: QuestionSubmitFormValues) => {
    setIsQuestionBeingSubmitted(true)
    await createAnswer({ questionId: id, formValues })
    await fetchQuestion()
    setIsQuestionBeingSubmitted(false)
  }

  return {
    question,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    handleQuestionSubmission,
  }
}
