import { Env } from 'shared/utils/index'
import { ActionName, PageKey } from 'utils/index'

export default (pageKey: PageKey) => {
  /* istanbul ignore next */
  if (process.env.NODE_ENV !== Env.Test) window.scrollTo(0, 0)

  return {
    type: ActionName.SwitchPage,
    payload: pageKey,
  }
}
