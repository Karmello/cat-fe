import qs from 'qs'

import { PageKey } from 'utils/index'
import { getPageByKey } from 'client/helpers/index'
import { getHistory } from 'client/render/index'
import { getStore } from 'client/store/index'

export default (pageKey: PageKey, query?: { [key: string]: string }) => {
  //
  const { app } = getStore().getState()
  if (app && app.isMakingRequest) return

  const { push } = getHistory()
  let path = getPageByKey(pageKey).path
  if (query) path += `?${qs.stringify(query)}`
  push(path)
}
