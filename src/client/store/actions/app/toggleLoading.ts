import { ActionName, MIN_LOAD_TIME } from 'utils/index'

export default (isLoading: boolean) => dispatch => {
  if (!isLoading) {
    return new Promise(resolve => {
      setTimeout(() => {
        dispatch({
          type: ActionName.ToggleLoading,
          payload: isLoading,
        })
        resolve()
      }, MIN_LOAD_TIME)
    })
  } else {
    dispatch({
      type: ActionName.ToggleLoading,
      payload: isLoading,
    })
  }
}
