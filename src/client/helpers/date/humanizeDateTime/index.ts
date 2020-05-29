import moment from 'moment/moment'

export default (timestamp: number): string => moment.utc(moment(timestamp)).fromNow()
