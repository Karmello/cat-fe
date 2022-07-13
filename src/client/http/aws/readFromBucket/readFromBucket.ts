import aws4 from 'aws4'

import instance from 'client/http/aws/index'
import { getStore } from 'client/store/index'

export default (url: string): Promise<{ data: string }> => {
  //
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
