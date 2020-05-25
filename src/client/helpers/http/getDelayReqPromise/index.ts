import { REQUEST_DELAY } from 'utils/index'

export default () => new Promise(resolve => setTimeout(resolve, REQUEST_DELAY))
