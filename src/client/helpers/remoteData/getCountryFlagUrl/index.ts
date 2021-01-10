import { IUser } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE } from 'utils/index'

export default (profileUser: IUser) =>
  `https://www.countryflags.io/${profileUser.country.toLowerCase()}/shiny/${COUNTRY_FLAG_SIZE}.png`
