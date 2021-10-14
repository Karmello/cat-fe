import { format } from 'date-fns'
import { DATE_TIME_FORMAT } from 'shared/utils/index'

export default (req, res) =>
  res.status(200).send({
    status: 'OK',
    lang: process.env.APP_LANG,
    branch: process.env.CI_COMMIT_REF_NAME,
    commit: process.env.CI_COMMIT_SHA,
    buildTime: process.env.BUILD_TIMESTAMP
      ? format(Number(process.env.BUILD_TIMESTAMP), DATE_TIME_FORMAT)
      : undefined,
  })
