import { AxiosResponse } from 'axios'

import instance from 'client/aws'

export default (url: string): Promise<AxiosResponse> => {
  return instance(url, {
    method: 'GET',
    responseType: 'arraybuffer',
  })
}
