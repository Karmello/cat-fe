import moment from 'moment/moment'

export default (date: string): number => {
  const m = moment(new Date(date).toISOString())
  const age = moment().diff(m, 'years', true)
  return Math.floor(age)
}
