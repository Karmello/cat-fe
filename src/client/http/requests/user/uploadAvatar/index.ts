import { getDelayReqPromise } from 'client/helpers'

const S3 = require('aws-sdk/clients/s3')

export default async (userId: string, file: string): Promise<any> => {
  //
  const res = await Promise.all([
    new S3.ManagedUpload({
      params: {
        Bucket: 'ask-the-world-dev',
        Key: `${userId}/avatar.png`,
        Body: file,
        ACL: 'public-read',
      },
    }).promise(),
    getDelayReqPromise(),
  ])

  return res[0]
}
