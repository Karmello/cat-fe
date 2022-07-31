import { ApiUrlPath } from 'atw-shared/utils'
import { TUpdatePasswordFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { api } from 'client/http'

export default async (formValues: TUpdatePasswordFormValues): Promise<unknown> => {
  //
  const {
    environment: { API_PATH },
  } = getStore().getState()

  return await api.put(API_PATH + ApiUrlPath.UserPassword, {
    ...formValues,
  })
}
