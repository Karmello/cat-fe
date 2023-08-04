import get from 'lodash/get'
import set from 'lodash/set'
import unset from 'lodash/unset'

import { Lang } from 'atw-shared/utils'
import { Theme } from 'react-toastify'

const ROOT_KEY = 'ask-the-world-app'

const getRootConfig = () => {
  let value
  try {
    value = window.localStorage.getItem(ROOT_KEY)
  } catch {
    value = null
  }
  return value
}

export default () => {
  const getLocalValue = (path: string) => {
    const rootConfig = getRootConfig()
    const currentValue = JSON.parse(rootConfig) || {}
    return get(currentValue, path, null)
  }

  const setLocalValue = (path: string, value: string): void => {
    const rootConfig = getRootConfig()
    const currentValue = JSON.parse(rootConfig) || {}
    window.localStorage.setItem(ROOT_KEY, JSON.stringify(set(currentValue, path, value)))
  }

  const removeLocalItem = (path: string) => {
    const rootConfig = getRootConfig()
    const currentValue = JSON.parse(rootConfig) || {}
    unset(currentValue, path)
    window.localStorage.setItem(ROOT_KEY, JSON.stringify(currentValue))
  }

  const setLocalAuthUser = ({ id, token }: { id: string; token: string }): void => {
    setLocalValue('authUser.id', id)
    setLocalValue('authUser.token', token)
  }

  const setLocalUserConfig = (id: string, lang?: Lang, theme?: Theme): void => {
    if (lang) {
      setLocalValue(`users.${id}.lang`, lang)
    }
    if (theme) {
      setLocalValue(`users.${id}.theme`, theme)
    }
  }

  const removeLocalAuthUser = () => {
    removeLocalItem('authUser.token')
  }

  const getLocalAuthUser = (): { id: string; token: string } => {
    return getLocalValue('authUser')
  }

  const getLocalUserConfig = (id: string): { lang: Lang; theme: Theme } => {
    return getLocalValue(`users.${id}`)
  }

  const getLastUserConfig = () => {
    const id = getLocalAuthUser()?.id
    return id ? getLocalUserConfig(id) : null
  }

  return {
    setLocalAuthUser,
    setLocalUserConfig,
    removeLocalAuthUser,
    getLocalAuthUser,
    getLocalUserConfig,
    getLastUserConfig,
  }
}
