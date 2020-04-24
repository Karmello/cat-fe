import { ActionName, PageKey } from 'utils/index'

export default (pageKey: PageKey) => ({
  type: ActionName.SwitchPage,
  payload: pageKey,
})
