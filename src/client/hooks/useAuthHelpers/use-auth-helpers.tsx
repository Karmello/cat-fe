import { useTranslation } from 'react-i18next'

import { Filter, IUser } from 'cat-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME } from 'client/utils'
import { useAppContext, usePageStateContext } from 'client/hooks'

import {
  getLocalLastUserConfig,
  setLocalAuthUser,
  startUserSocket,
} from 'client/services'

export const useAuthHelpers = () => {
  const { i18n } = useTranslation('cat')

  const { setAuthUser } = useAppContext()
  const { setBrowseQuestionsPageState, setRandomizerCategory } = usePageStateContext()

  const handleAuthSuccess = (user: IUser, token: string) => {
    const lastUserConfig = getLocalLastUserConfig()
    const html = document.querySelector('html')
    html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
    i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

    if (user.config.confirmed) {
      setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.Answered }))
    }

    setAuthUser(user)
    setLocalAuthUser({ id: user._id.toString(), token })

    startUserSocket(user._id.toString())
    setRandomizerCategory('any')
  }

  return {
    handleAuthSuccess,
  }
}
