import { AppEnv } from 'atw-shared'
import { ActionName, PageKey } from 'utils'

export default (pageKey: PageKey) => {
  if (process.env.NODE_ENV !== AppEnv.Test) window.scrollTo(0, 0)

  return {
    type: ActionName.SwitchPage,
    payload: pageKey,
  }
}
