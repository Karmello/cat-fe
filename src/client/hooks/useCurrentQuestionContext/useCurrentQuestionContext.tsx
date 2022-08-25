import React, { useState, useMemo, ReactNode } from 'react'

type CurrentQuestionContext = {
  isContextMenuLoading: boolean
  setIsContextMenuLoading: (isContextMenuLoading: boolean) => void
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
  const [isContextMenuLoading, setIsContextMenuLoading] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isContextMenuLoading,
      setIsContextMenuLoading,
      isSubmitting,
      setIsSubmitting,
      isInReanswerMode,
      setIsInReanswerMode,
    }

    return value
  }, [isContextMenuLoading, isInReanswerMode, isSubmitting])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
