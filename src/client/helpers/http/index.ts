import { REQUEST_DELAY } from 'utils/index'
import { getStore } from 'client/store'
import { toggleLoading } from 'client/store/actions'

export const getDelayReqPromise = () =>
  new Promise(resolve => {
    //
    const { dispatch } = getStore()
    setTimeout(() => {
      dispatch(toggleLoading(false))
      resolve()
    }, REQUEST_DELAY)
  })
