import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { getHistory } from 'client/setup/render'

export default () => {
  const { pathname, search } = useLocation()
  const { push, replace } = getHistory()

  const navigateTo = (
    pagePath: string,
    query?: { [key: string]: string },
    replaceInHistory?: boolean
  ) => {
    let currentPath = pathname
    if (search) currentPath += search

    let path = pagePath
    if (query) path += `?${qs.stringify(query)}`

    if (path !== currentPath) {
      if (replaceInHistory) {
        replace(path)
      } else {
        push(path)
      }
    }
  }

  return {
    navigateTo,
  }
}
