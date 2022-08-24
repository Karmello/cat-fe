import React, { useState, useMemo, ReactNode } from 'react'

import { AccountStatus } from 'atw-shared/utils'
import { PageKey, ModalName } from 'client/utils'

import {
  useStoreData,
  CurrentQuestionContext,
  useGetTopQuestions,
  useGetQuestions,
  useGetQuestion,
} from 'client/hooks'

const Context = React.createContext<CurrentQuestionContext>(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  const {
    app: { currentAccountStatus, currentPageKey },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

  const { data: topQuestions } = useGetTopQuestions()
  const { data: questions } = useGetQuestions()
  const { data: question } = useGetQuestion()

  const [isContextMenuLoading, setIsContextMenuLoading] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const currentQuestions = useMemo(() => {
    return (
      (currentPageKey === PageKey.HomePage && topQuestions) ||
      (currentPageKey === PageKey.BrowseQuestionsPage && questions)
    )
  }, [topQuestions, questions, currentPageKey])

  const currentQuestion = useMemo(() => {
    return question?.data[0] || currentQuestions?.data?.find(q => q._id === questionId)
  }, [question, questionId, currentQuestions])

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isLoading:
        currentAccountStatus !== AccountStatus.UNKNOWN && !currentQuestion?.voting,
      isContextMenuLoading,
      setIsContextMenuLoading,
      isSubmitting,
      setIsSubmitting,
      currentPageKey,
      currentQuestions,
      currentQuestion,
      isInReanswerMode,
      setIsInReanswerMode,
    }

    return value
  }, [currentQuestion, isContextMenuLoading, isInReanswerMode, isSubmitting])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
