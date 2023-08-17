import { createContext, useContext, useState, ReactNode } from 'react'

import { AccountStatus } from 'atw-shared/utils'

type TAppContext = {
  isAppLoading: boolean
  recoverPassToken: string
  redirectQuestionId: string
  accountStatus: AccountStatus
  setIsAppLoading: (isLoading: boolean) => void
  setRecoverPassToken: (token: string) => void
  setRedirectQuestionId: (url: string) => void
  setAccountStatus: (status: AccountStatus) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type Props = {
  children: ReactNode
}

export const AppContextProvider = ({ children }: Props) => {
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true)
  const [recoverPassToken, setRecoverPassToken] = useState<string>('')
  const [redirectQuestionId, setRedirectQuestionId] = useState<string | null>(null)
  const [accountStatus, setAccountStatus] = useState<AccountStatus | null>(null)

  return (
    <AppContext.Provider
      value={{
        isAppLoading,
        recoverPassToken,
        redirectQuestionId,
        accountStatus,
        setIsAppLoading,
        setRecoverPassToken,
        setRedirectQuestionId,
        setAccountStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}
