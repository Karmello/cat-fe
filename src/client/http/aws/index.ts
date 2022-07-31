import axios from 'axios'

import { REQUEST_TIMEOUT } from 'client/utils'

export default axios.create({
  timeout: REQUEST_TIMEOUT,
})
