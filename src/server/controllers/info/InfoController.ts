import { Request, Response } from 'express'
import { format } from 'date-fns'
import { DATE_TIME_FORMAT } from 'atw-shared/utils'

export default (req: Request, res: Response) =>
  res.status(200).send({
    status: 'OK',
    lang: process.env.APP_LANG,
    buildTime: process.env.BUILD_TIMESTAMP
      ? format(Number(process.env.BUILD_TIMESTAMP), DATE_TIME_FORMAT)
      : undefined,
  })
