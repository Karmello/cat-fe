import qs from 'qs'

import { PageKey } from 'client/utils'
import { getPageByKey } from 'client/helpers'
import { getHistory } from 'client/setup/render'
import { getStore } from 'client/store'

export default (
  pageKey: PageKey,
  query?: { [key: string]: string },
  replaceInHistory?: boolean
) => {
  const { app } = getStore().getState()

  const { push, replace } = getHistory()
  let path = getPageByKey(pageKey).path
  if (query) path += `?${qs.stringify(query)}`

  if ((app && app.currenPageKey === pageKey) || replaceInHistory) {
    replace(path)
  } else {
    push(path)
  }
}
