import axios from 'axios'
import { cacheAdapterEnhancer } from 'axios-extensions'
import aws4 from 'aws4'

import { getStore } from 'client/store/index'
import { REQUEST_TIMEOUT } from 'utils/index'

const instance = axios.create({
  timeout: REQUEST_TIMEOUT,
  adapter: cacheAdapterEnhancer(axios.defaults.adapter),
})

export default (src: string) => {
  //
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = getStore().getState().environment
  const { hostname, pathname } = new URL(src)

  let signedRequest = aws4.sign(
    {
      method: 'GET',
      host: hostname,
      path: pathname,
      url: src,
      responseType: 'arraybuffer',
    },
    {
      accessKeyId: AWS_ACCESS_KEY_ID,
      secretAccessKey: AWS_SECRET_ACCESS_KEY,
    }
  )

  delete signedRequest.headers['Host']
  delete signedRequest.headers['Content-Length']

  return instance(signedRequest)
}
