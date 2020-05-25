import moment from 'moment/moment'

export default (timestamp: number) => moment.utc(moment(timestamp)).fromNow()
