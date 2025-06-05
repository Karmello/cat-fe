import { createContext, useContext, useState, ReactNode } from 'react'

import { THEME } from '@karmello/wa-bb'
import { AccountStatus, IUser } from 'cat-shared/utils'

type TAppContext = {
  theme: THEME
  setTheme: (theme: THEME) => void
  isAppLoading: boolean
  setIsAppLoading: (isLoading: boolean) => void
  showAppDimmer: boolean
  setShowAppDimmer: (showAppDimmer: boolean) => void
  showAppNotifications: boolean
  setShowAppNotifications: (showAppNotifications: boolean) => void
  accountStatus: AccountStatus
  setAccountStatus: (status: AccountStatus) => void
  authUser: IUser | null
  setAuthUser: (user: IUser) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type Props = {
  children: ReactNode
}

export const AppContextProvider = ({ children }: Props) => {
  const [theme, setTheme] = useState<THEME>(
    document.querySelector('html').getAttribute('data-theme') as THEME
  )
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true)
  const [showAppDimmer, setShowAppDimmer] = useState<boolean>(false)
  const [showAppNotifications, setShowAppNotifications] = useState<boolean>(false)
  const [accountStatus, setAccountStatus] = useState<AccountStatus | null>(null)
  const [authUser, setAuthUser] = useState<IUser | null>(null)

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        isAppLoading,
        setIsAppLoading,
        showAppDimmer,
        setShowAppDimmer,
        showAppNotifications,
        setShowAppNotifications,
        accountStatus,
        setAccountStatus,
        authUser,
        setAuthUser,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}
