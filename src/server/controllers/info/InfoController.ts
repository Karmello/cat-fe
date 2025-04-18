import { Request, Response } from 'express'
import format from 'date-fns/format'
import { DATE_TIME_FORMAT } from 'cat-shared/utils'

export default (req: Request, res: Response) => {
  res.status(200).send({
    status: 'OK',
    buildTime: process.env.BUILD_TIMESTAMP
      ? format(Number(process.env.BUILD_TIMESTAMP), DATE_TIME_FORMAT)
      : undefined,
  })
}
