import aws4 from 'aws4'
import { AxiosResponse } from 'axios'

import instance from 'client/http/aws'
import { getStore } from 'client/store'

export default (url: string): Promise<AxiosResponse> => {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = getStore().getState().environment
  const { hostname, pathname } = new URL(url)

  const signedRequest = aws4.sign(
    {
      method: 'GET',
      host: hostname,
      path: pathname,
      url,
      responseType: 'arraybuffer',
    },
    {
      accessKeyId: AWS_ACCESS_KEY_ID,
      secretAccessKey: AWS_SECRET_ACCESS_KEY,
    }
  )

  delete signedRequest.headers.Host
  delete signedRequest.headers['Content-Length']

  return instance(signedRequest)
}
