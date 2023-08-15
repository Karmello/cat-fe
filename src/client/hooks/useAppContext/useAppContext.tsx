import { createContext, useContext, useState, ReactNode } from 'react'

type TAppContext = {
  isAppLoading: boolean
  recoverPassToken: string
  redirectQuestionId: string
  setIsAppLoading: (isLoading: boolean) => void
  setRecoverPassToken: (token: string) => void
  setRedirectQuestionId: (url: string) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type Props = {
  children: ReactNode
}

export const AppContextProvider = ({ children }: Props) => {
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true)
  const [recoverPassToken, setRecoverPassToken] = useState<string>('')
  const [redirectQuestionId, setRedirectQuestionId] = useState<string | null>(null)

  return (
    <AppContext.Provider
      value={{
        isAppLoading,
        recoverPassToken,
        redirectQuestionId,
        setIsAppLoading,
        setRecoverPassToken,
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
