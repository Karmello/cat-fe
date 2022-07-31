import { AppEnv } from 'atw-shared/utils'
import { ActionName, PageKey } from 'client/utils'

export default (pageKey: PageKey) => {
  if (process.env.NODE_ENV !== AppEnv.Test) window.scrollTo(0, 0)

  return {
    type: ActionName.SwitchPage,
    payload: pageKey,
  }
}
