import { createContext, useContext, useState, ReactNode } from 'react'

type TQuestionContext = {
  isInReanswerMode: boolean
  isMakingRequest: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  setIsMakingRequest: (isMakingRequest: boolean) => void
}

const QuestionContext = createContext<TQuestionContext>({} as TQuestionContext)

type Props = {
  children: ReactNode
}

export const QuestionContextProvider = ({ children }: Props) => {
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(false)

  return (
    <QuestionContext.Provider
      value={{
        isInReanswerMode,
        isMakingRequest,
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
