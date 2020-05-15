import { Theme } from '@material-ui/core/styles'
import { IUser } from 'shared/utils/index'

type TProps = {
  theme: Theme
  showNoAccessModal?: boolean
  userData?: IUser
}

export default TProps
