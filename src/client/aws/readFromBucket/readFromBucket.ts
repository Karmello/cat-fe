import aws4 from 'aws4'
import { AxiosResponse } from 'axios'

import instance from 'client/aws'

export default (url: string): Promise<AxiosResponse> => {
  console.log(url)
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
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    }
  )

  delete signedRequest.headers.Host
  delete signedRequest.headers['Content-Length']

  return instance(signedRequest)
}
