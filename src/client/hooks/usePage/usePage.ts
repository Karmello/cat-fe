import qs from 'qs'

import { getHistory, getQueryClient } from 'client/setup/render'

type Args = {
  path: string
  query?: Record<string, string>
  replaceInHistory?: boolean
  blockIfReqOn?: boolean
}

export default () => {
  const navigateTo = ({
    path,
    query,
    replaceInHistory = false,
    blockIfReqOn = false,
  }: Args) => {
    if (blockIfReqOn) {
      const queryClient = getQueryClient()
      if (queryClient.isFetching() || queryClient.isMutating()) {
        console.info('History navigation skipped')
        return
      }
    }

    const { push, replace, location } = getHistory()
    let currentPath = location.pathname
    if (location.search) currentPath += location.search

    let finalPath = path
    if (query) finalPath += `?${qs.stringify(query)}`

    if (finalPath !== currentPath) {
      if (replaceInHistory) {
        replace(finalPath)
      } else {
        push(finalPath)
      }
    }
  }

  return {
    navigateTo,
  }
}
