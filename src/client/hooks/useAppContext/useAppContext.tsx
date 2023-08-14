import { createContext, useContext, useState, ReactNode } from 'react'

type TAppContext = {
  isAppLoading: boolean
  isRecoverPassFieldEnabled: boolean
  redirectQuestionId: string
  setIsAppLoading: (isLoading: boolean) => void
  setIsRecoverPassFieldEnabled: (isEnabled: boolean) => void
  setRedirectQuestionId: (url: string) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type Props = {
  children: ReactNode
}

export const AppContextProvider = ({ children }: Props) => {
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true)
  const [isRecoverPassFieldEnabled, setIsRecoverPassFieldEnabled] =
    useState<boolean>(false)
  const [redirectQuestionId, setRedirectQuestionId] = useState<string | null>(null)

  return (
    <AppContext.Provider
      value={{
        isAppLoading,
        isRecoverPassFieldEnabled,
        redirectQuestionId,
        setIsAppLoading,
        setIsRecoverPassFieldEnabled,
        setRedirectQuestionId,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}
