import { REQUEST_DELAY } from 'utils/index'

export const getDelayReqPromise = () => new Promise(resolve => setTimeout(resolve, REQUEST_DELAY))
