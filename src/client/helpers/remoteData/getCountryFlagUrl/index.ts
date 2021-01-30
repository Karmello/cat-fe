import { IUser } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE } from 'utils/index'

export default (user: IUser) =>
  `https://www.countryflags.io/${user.country.toLowerCase()}/shiny/${COUNTRY_FLAG_SIZE}.png`
