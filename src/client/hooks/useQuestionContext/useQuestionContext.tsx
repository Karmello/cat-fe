import { createContext, useContext, useState, ReactNode } from 'react'

import { IQuestion } from 'atw-shared/utils'

type TQuestionsData = {
  count: number
  data: IQuestion[]
}

type TQuestionContext = {
  currentQuestion: IQuestion
  currentQuestions: TQuestionsData
  isInReanswerMode: boolean
  isMakingRequest: boolean
  setCurrentQuestion: (question: IQuestion) => void
  setCurrentQuestions: (data: TQuestionsData) => void
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  setIsMakingRequest: (isMakingRequest: boolean) => void
}

const QuestionContext = createContext<TQuestionContext>({} as TQuestionContext)

type TProps = {
  children: ReactNode
}

export const QuestionContextProvider = ({ children }: TProps) => {
  const [currentQuestion, setCurrentQuestion] = useState<IQuestion>(null)
  const [currentQuestions, setCurrentQuestions] = useState<TQuestionsData>(null)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(false)

  return (
    <QuestionContext.Provider
      value={{
        currentQuestion,
        currentQuestions,
        isInReanswerMode,
        isMakingRequest,
        setCurrentQuestion,
        setCurrentQuestions,
        setIsInReanswerMode,
        setIsMakingRequest,
      }}
    >
      {children}
    </QuestionContext.Provider>
  )
}

export const useQuestionContext = () => {
  return useContext(QuestionContext)
}
