import { createContext, useContext, useState, ReactNode } from 'react'

import { AccountStatus, Filter, IUser } from 'cat-shared/utils'
import { FormName } from 'client/utils'

type TAppContext = {
  isAppLoading: boolean
  setIsAppLoading: (isLoading: boolean) => void
  showAppDimmer: boolean
  setShowAppDimmer: (showAppDimmer: boolean) => void
  showAppNotifications: boolean
  setShowAppNotifications: (showAppNotifications: boolean) => void
  isSubmitQuestionFormDirty: boolean
  setIsSubmitQuestionFormDirty: (isDirty: boolean) => void
  authForm: FormName
  setAuthForm: (form: FormName) => void
  listActiveQuestionId: string | null
  setListActiveQuestionId: (id: string | null) => void
  randomQuestionIndex: number | null
  setRandomQuestionIndex: (index: number | null) => void
  recoverPassToken: string
  setRecoverPassToken: (token: string) => void
  redirectQuestionId: string
  setRedirectQuestionId: (url: string) => void
  accountStatus: AccountStatus
  setAccountStatus: (status: AccountStatus) => void
  settingsPageState: SettingsPageState
  setSettingsPageState: (state: SettingsPageState) => void
  browseQuestionsPageState: BrowseQuestionsPageState
  setBrowseQuestionsPageState: (
    state: (state: BrowseQuestionsPageState) => BrowseQuestionsPageState
  ) => void
  authUser: IUser | null
  setAuthUser: (user: IUser) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type Props = {
  children: ReactNode
}

type SettingsPageState = {
  tabNo: number
}

type BrowseQuestionsPageState = {
  pageNo: number
  filter: Filter
  category: string
  search: string
}

export const AppContextProvider = ({ children }: Props) => {
  const [isAppLoading, setIsAppLoading] = useState<boolean>(true)
  const [showAppDimmer, setShowAppDimmer] = useState<boolean>(false)
  const [showAppNotifications, setShowAppNotifications] = useState<boolean>(false)
  const [isSubmitQuestionFormDirty, setIsSubmitQuestionFormDirty] =
    useState<boolean>(false)
  const [authForm, setAuthForm] = useState<FormName>(FormName.AuthenticationForm)
  const [listActiveQuestionId, setListActiveQuestionId] = useState<string | null>(null)
  const [randomQuestionIndex, setRandomQuestionIndex] = useState<number>(null)
  const [recoverPassToken, setRecoverPassToken] = useState<string>('')
  const [redirectQuestionId, setRedirectQuestionId] = useState<string | null>(null)
  const [accountStatus, setAccountStatus] = useState<AccountStatus | null>(null)
  const [settingsPageState, setSettingsPageState] = useState<SettingsPageState>({
    tabNo: 1,
  })

  const [browseQuestionsPageState, setBrowseQuestionsPageState] =
    useState<BrowseQuestionsPageState>({
      pageNo: 1,
      filter: Filter.NotAnswered,
      category: 'any',
      search: '',
    })

  const [authUser, setAuthUser] = useState<IUser | null>(null)

  return (
    <AppContext.Provider
      value={{
        isAppLoading,
        setIsAppLoading,
        showAppDimmer,
        setShowAppDimmer,
        showAppNotifications,
        setShowAppNotifications,
        isSubmitQuestionFormDirty,
        setIsSubmitQuestionFormDirty,
        authForm,
        setAuthForm,
        listActiveQuestionId,
        setListActiveQuestionId,
        randomQuestionIndex,
        setRandomQuestionIndex,
        recoverPassToken,
        setRecoverPassToken,
        redirectQuestionId,
        setRedirectQuestionId,
        accountStatus,
        setAccountStatus,
        settingsPageState,
        setSettingsPageState,
        browseQuestionsPageState,
        setBrowseQuestionsPageState,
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
