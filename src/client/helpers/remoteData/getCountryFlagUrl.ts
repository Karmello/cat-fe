import { IUser } from 'shared/utils'

export default (user: IUser) => `https://countryflagsapi.com/png/${user.country.toLowerCase()}`
