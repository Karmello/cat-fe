import { IUser } from 'shared/utils/index'

export default {
  authButton: 'Login / Register',
  getHeading: (user: IUser) => ['Hi', user ? ` ${user.username}` : '', ' !'],
}
