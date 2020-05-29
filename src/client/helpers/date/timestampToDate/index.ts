import moment from 'moment/moment'

export default (timestamp: number): string => moment(timestamp).format('YYYY-MM-DD')
