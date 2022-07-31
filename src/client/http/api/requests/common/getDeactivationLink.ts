import { ApiUrlPath } from 'atw-shared/utils'
import { geStore } from 'client/store'
import { api } from 'client/http'

export default async (): Promise<unknown> => {
  //
  const { API_PATH } = geStore().getState().environment
  return await api.get(API_PATH + ApiUrlPath.UserDeactivationLink)
}
