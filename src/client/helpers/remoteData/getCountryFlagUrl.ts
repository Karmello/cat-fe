import { IUser } from 'atw-shared'

export default (user: IUser) => `https://countryflagsapi.com/png/${user.country.toLowerCase()}`
