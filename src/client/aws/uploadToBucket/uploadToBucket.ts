import aws4 from 'aws4'

import instance from 'client/aws'

export default async (url: string, data: unknown): Promise<unknown> => {
  const { hostname, pathname } = new URL(url)

  const signedRequest = aws4.sign(
    {
      method: 'PUT',
      host: hostname,
      path: pathname,
      url,
      headers: {
        'Content-Type': 'image/png',
        'x-amz-content-sha256': 'UNSIGNED-PAYLOAD',
      },
      data,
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
