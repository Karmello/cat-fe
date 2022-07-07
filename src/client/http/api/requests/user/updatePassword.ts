import { ApiUrlPath } from 'shared/utils/index'
import { TUpdatePasswordFormValues } from 'utils/index'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (formValues: TUpdatePasswordFormValues): Promise<unknown> => {
  //
  const {
    environment: { API_PATH },
  } = getStore().getState()

  return await api.put(API_PATH + ApiUrlPath.UserPassword, {
    ...formValues,
  })
}
