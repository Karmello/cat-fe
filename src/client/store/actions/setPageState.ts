import { ActionName, PageKey } from 'client/utils'

export default (pageKey: PageKey, config: Record<string, unknown>) => ({
  type: ActionName.SetPageState,
  payload: {
    pageConfig: {
      pageKey,
      config,
    },
  },
})
