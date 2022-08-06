import { IUser } from 'atw-shared/utils'

export const getCountryFlagUrl = (user: IUser) => {
  return `https://countryflagsapi.com/png/${user.country.toLowerCase()}`
}
