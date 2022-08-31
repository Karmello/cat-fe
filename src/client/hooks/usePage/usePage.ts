import qs from 'qs'

import { getHistory } from 'client/setup/render'

export default () => {
  const navigateTo = (
    pagePath: string,
    query?: { [key: string]: string },
    replaceInHistory?: boolean
  ) => {
    const { push, replace } = getHistory()
    let path = pagePath
    if (query) path += `?${qs.stringify(query)}`

    if (replaceInHistory) {
      replace(path)
    } else {
      push(path)
    }
  }

  return {
    navigateTo,
  }
}
