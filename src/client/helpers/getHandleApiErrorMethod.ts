import { AxiosError } from 'axios'
import keys from 'lodash/keys'
import get from 'lodash/get'

export default setApiErrors => (err: AxiosError) => {
  const apiErrors = {}
  keys(err.response.data).forEach(
    key =>
      (apiErrors[String(key)] =
        get(err, `response.data[${key}].properties.message`) ||
        get(err, `response.data[${key}].message`))
  )
  setApiErrors(apiErrors)
}
