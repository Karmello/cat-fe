import { ApiUrlPath } from 'shared/utils/index'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (): Promise<unknown> => {
  //
  const { API_PATH } = getStore().getState().environment
  return await api.get(API_PATH + ApiUrlPath.UserDeactivationLink)
}
