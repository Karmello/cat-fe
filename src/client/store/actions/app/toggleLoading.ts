import { ActionName, MIN_LOAD_TIME } from 'utils/index'

export default (isLoading: boolean) => dispatch => {
  if (!isLoading) {
    setTimeout(() => {
      dispatch({
        type: ActionName.ToggleLoading,
        payload: isLoading,
      })
    }, MIN_LOAD_TIME)
  } else {
    dispatch({
      type: ActionName.ToggleLoading,
      payload: isLoading,
    })
  }
}
