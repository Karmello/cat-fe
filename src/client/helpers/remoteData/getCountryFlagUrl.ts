import { IUser } from 'shared/utils/index'

export default (user: IUser) => `https://countryflagsapi.com/png/${user.country.toLowerCase()}`
