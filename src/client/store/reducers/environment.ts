import { Action, EnvState } from 'client/utils'

export default (state = {} as EnvState, action: Action) => {
  switch (action.type) {
    default:
      return state
  }
}
