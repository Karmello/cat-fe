import React, { useState, useMemo, ReactNode } from 'react'

import { PageKey } from 'client/utils'

import {
  useStoreData,
  CurrentQuestionContext,
  useGetTopQuestions,
  useGetQuestions,
} from 'client/hooks'

const Context = React.createContext<CurrentQuestionContext>(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  const {
    app: { currentPageKey },
  } = useStoreData()

  const { data: topQuestions } = useGetTopQuestions()
  const { data: questions } = useGetQuestions()

  const [isContextMenuLoading, setIsContextMenuLoading] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const currentQuestions = useMemo(() => {
    return (
      (currentPageKey === PageKey.HomePage && topQuestions) ||
      (currentPageKey === PageKey.BrowseQuestionsPage && questions)
    )
  }, [topQuestions, questions, currentPageKey])

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isContextMenuLoading,
      setIsContextMenuLoading,
      isSubmitting,
      setIsSubmitting,
      currentQuestions,
      isInReanswerMode,
      setIsInReanswerMode,
    }

    return value
  }, [isContextMenuLoading, isInReanswerMode, isSubmitting])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
