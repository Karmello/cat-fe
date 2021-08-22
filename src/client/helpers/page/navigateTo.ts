import qs from 'qs'

import { PageKey } from 'utils/index'
import { getPageByKey } from 'client/helpers/index'
import { getHistory } from 'client/render'
import { getStore } from 'client/store/index'

export default (pageKey: PageKey, query?: { [key: string]: string }, replaceInHistory?) => {
  //
  const { app } = getStore().getState()
  if (app && app.isMakingRequest) return

  const { push, replace } = getHistory()
  let path = getPageByKey(pageKey).path
  if (query) path += `?${qs.stringify(query)}`

  if ((app && app.currentPageKey === pageKey) || replaceInHistory) {
    replace(path)
  } else {
    push(path)
  }
}
