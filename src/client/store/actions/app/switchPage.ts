import { AppEnv } from 'shared/utils/index'
import { ActionName, PageKey } from 'utils/index'

export default (pageKey: PageKey) => {
  if (process.env.NODE_ENV !== AppEnv.Test) window.scrollTo(0, 0)

  return {
    type: ActionName.SwitchPage,
    payload: pageKey,
  }
}
