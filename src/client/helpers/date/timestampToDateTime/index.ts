import moment from 'moment/moment'

export default (timestamp: number) => moment(timestamp).format('YYYY-MM-DD hh:mm:ss')
