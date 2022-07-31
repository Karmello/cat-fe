import axios from 'axios'

import { REQUEST_TIMEOUT } from 'utils'

export default axios.create({
  timeout: REQUEST_TIMEOUT,
})
