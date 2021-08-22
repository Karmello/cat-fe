import { format } from 'date-fns'
import { DATE_TIME_FORMAT } from 'shared/utils/index'

export default (timestamp: number) => format(timestamp, DATE_TIME_FORMAT)
