import { ApiUrlPath } from 'atw-shared/utils'
import { UpdatePasswordFormValues } from 'client/utils'
import { geStore } from 'client/store'
import { api } from 'client/http'

export default async (formValues: UpdatePasswordFormValues): Promise<unknown> => {
  //
  const {
    environment: { API_PATH },
  } = geStore().getState()

  return await api.put(API_PATH + ApiUrlPath.UserPassword, {
    ...formValues,
  })
}
