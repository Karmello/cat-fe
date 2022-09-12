import aws4 from 'aws4'
import { AxiosResponse } from 'axios'

import instance from 'client/aws'

export default (
  url: string,
  accessKeyId: string,
  secretAccessKey: string
): Promise<AxiosResponse> => {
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
      accessKeyId,
      secretAccessKey,
    }
  )

  delete signedRequest.headers.Host
  delete signedRequest.headers['Content-Length']

  return instance(signedRequest)
}
