import React, { useState, useMemo, ReactNode } from 'react'

type CurrentQuestionContext = {
  isSubmitting: boolean
  setIsSubmitting: (isSubmitting: boolean) => void
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
}

type Props = {
  children: ReactNode
}

const Context = React.createContext<CurrentQuestionContext>(null)

export const Provider = ({ children }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isSubmitting,
      setIsSubmitting,
      isInReanswerMode,
      setIsInReanswerMode,
    }

    return value
  }, [isInReanswerMode, isSubmitting])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
