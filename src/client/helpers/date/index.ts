import moment from 'moment/moment'

export const timestampToDate = (timestamp: number) => moment(timestamp).format('YYYY-MM-DD')

export const timestampToDateTime = (timestamp: number) =>
  moment(timestamp).format('YYYY-MM-DD hh:mm:ss')

export const humanizeDateTime = (timestamp: number) => moment.utc(moment(timestamp)).fromNow()
