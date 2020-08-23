import { AxiosError } from 'axios'
import keys from 'lodash/keys'
import get from 'lodash/get'

export const handleError = (errors, path: string) => {
  const content = get(errors, path)
  return content ? { content, pointing: 'below' } : undefined
}

export const getHandleApiErrorMethod = setApiErrors => (err: AxiosError) => {
  const apiErrors = {}
  keys(err.response.data).forEach(
    key =>
      (apiErrors[key] =
        get(err, `response.data[${key}].properties.message`) ||
        get(err, `err.response.data[${key}].message`))
  )
  setApiErrors(apiErrors)
}
