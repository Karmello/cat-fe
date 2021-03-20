import moment from 'moment/moment'

export default (dateTime: string): string =>
  moment(dateTime).format('dddd, MMMM Do YYYY, h:mm:ss a')
