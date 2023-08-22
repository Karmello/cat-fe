import { createContext, useContext, useState, ReactNode } from 'react'

import { IQuestion } from 'atw-shared/utils'

type TQuestionContext = {
  currentQuestion: IQuestion
  isInReanswerMode: boolean
  isMakingRequest: boolean
  setCurrentQuestion: (question: IQuestion) => void
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  setIsMakingRequest: (isMakingRequest: boolean) => void
}

const QuestionContext = createContext<TQuestionContext>({} as TQuestionContext)

type Props = {
  children: ReactNode
}

export const QuestionContextProvider = ({ children }: Props) => {
  const [currentQuestion, setCurrentQuestion] = useState<IQuestion>(null)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(false)

  return (
    <QuestionContext.Provider
      value={{
        currentQuestion,
        isInReanswerMode,
        isMakingRequest,
        setCurrentQuestion,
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
