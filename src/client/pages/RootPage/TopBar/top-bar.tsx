import { ReactElement, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { MenuBar } from '@karmello/ui-bb'
import { AccountStatus, Filter } from 'cat-shared/utils'
import { FormName } from 'client/utils'

import {
  useAppContext,
  useModalDialogContext,
  usePage,
  usePageStateContext,
} from 'client/hooks'

import {
  getAccountStatus,
  getLocalAuthUser,
  removeLocalAuthUser,
  killUserSocket,
  killQuestionSocket,
} from 'client/services'

type Props = {
  children: ReactElement
}

const TopBar = ({ children }: Props) => {
  const { t } = useTranslation('cat')
  const { pathname, search } = useLocation()

  const { navigateTo } = usePage()
  const { closeAllModals } = useModalDialogContext()

  const { authUser, setAuthUser, showAppNotifications, setShowAppNotifications } =
    useAppContext()

  const {
    setRedirectQuestionId,
    setAuthForm,
    setSettingsPageState,
    setBrowseQuestionsPageState,
    authForm,
    setRandomizerCategory,
  } = usePageStateContext()

  const accountStatus = getAccountStatus(authUser)
  const localAuthUser = getLocalAuthUser()

  const MAIN_MENU_OPTIONS = useMemo(() => {
    const options = [
      { value: '/home', text: t('rootPage.topBar.browse.items.home') },
      { value: '/random', text: t('rootPage.topBar.browse.items.random') },
      { value: '/browse', text: t('rootPage.topBar.browse.items.all') },
      { value: '/create', text: t('rootPage.topBar.creator') },
      { value: '/best', text: t('rootPage.topBar.bestOfTheBest') },
    ]

    if (localAuthUser.isAdmin === 'true') {
      options.push({ value: '/data', text: t('rootPage.topBar.dataManager') })
    }

    return options
  }, [localAuthUser.isAdmin])

  const SIDE_MENU_OPTIONS = useMemo(() => {
    if (accountStatus !== AccountStatus.UNKNOWN) {
      return [
        { value: '/profile', text: t('rootPage.topBar.menu.items.profile') },
        { value: '/settings', text: t('rootPage.topBar.menu.items.settings') },
        { value: '/logout', text: t('rootPage.topBar.menu.items.logout') },
      ]
    } else {
      return [
        {
          value: FormName.AuthenticationForm,
          text: t('rootPage.topBar.menu.items.login'),
        },
        {
          value: FormName.RegistrationForm,
          text: t('rootPage.topBar.menu.items.register'),
        },
      ]
    }
  }, [accountStatus])

  const onMenuItemClick = (path: string, formName?: FormName) => {
    if (showAppNotifications) {
      setShowAppNotifications(false)
    }

    if (path === '/logout') {
      return onLogoutClick()
    }

    if (path === '/auth') {
      if (pathname === '/question') {
        setRedirectQuestionId(search.split('=')[1])
      }
      setAuthForm(formName)
    }

    navigateTo({
      path,
      query: path === '/profile' ? { _id: authUser._id.toString() } : null,
    })
  }

  const onLogoutClick = () => {
    killUserSocket()
    killQuestionSocket()
    removeLocalAuthUser()
    setSettingsPageState({ tabNo: 1 })
    setBrowseQuestionsPageState(state => ({
      ...state,
      filter: Filter.Answered,
      category: 'any',
      search: '',
      pageNo: 1,
    }))
    setAuthUser(null)
    setRandomizerCategory('any')
    closeAllModals()
    if (showAppNotifications) {
      setShowAppNotifications(false)
    }
    navigateTo({ path: '/auth' })
  }

  return (
    <MenuBar
      mainMenuProps={{
        options: MAIN_MENU_OPTIONS,
        value: pathname,
        onChange: value => onMenuItemClick(value),
        placeholder: t('rootPage.topBar.browse.label'),
      }}
      selectedItem={pathname}
      sideMenuProps={{
        options: SIDE_MENU_OPTIONS,
        value: pathname === '/auth' ? authForm : pathname,
        onChange: value => {
          if (
            [FormName.AuthenticationForm, FormName.RegistrationForm].includes(
              value as FormName
            )
          ) {
            onMenuItemClick('/auth', value as FormName)
          } else {
            onMenuItemClick(value)
          }
        },
        placeholder: t('rootPage.topBar.menu.label'),
        width: '110px',
      }}
    >
      {children}
    </MenuBar>
  )
}

export default TopBar
