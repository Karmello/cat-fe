import { format } from 'date-fns'
import { DATE_TIME_FORMAT } from 'atw-shared/utils'

export default (timestamp: number) => format(timestamp, DATE_TIME_FORMAT)
