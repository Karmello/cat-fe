import qs from 'qs'

import { getHistory, getQueryClient } from 'client/setup/render'

export default () => {
  const navigateTo = (
    pagePath: string,
    query?: { [key: string]: string },
    replaceInHistory?: boolean
  ) => {
    const queryClient = getQueryClient()
    if (queryClient.isFetching() || queryClient.isMutating()) {
      return
    }

    const { push, replace, location } = getHistory()
    let currentPath = location.pathname
    if (location.search) currentPath += location.search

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
