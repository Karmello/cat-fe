import { ApiUrlPath } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { api } from 'client/http'

export default async (): Promise<unknown> => {
  //
  const { API_PATH } = getStore().getState().environment
  return await api.get(API_PATH + ApiUrlPath.UserDeactivationLink)
}
