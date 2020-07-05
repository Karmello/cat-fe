import { config, S3 } from 'aws-sdk'

import { getStore } from 'client/store/index'
import { getDelayReqPromise } from 'client/helpers'

export default async (userId: string, file: string): Promise<any> => {
  //
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = getStore().getState().environment

  config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY,
    region: 'eu-central-1',
  })

  const s3 = new S3()

  const res = await Promise.all([
    s3.putObject({
      Bucket: 'ask-the-world-dev',
      Key: `${userId}/avatar.png`,
      Body: file,
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
