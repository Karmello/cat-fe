import { AxiosResponse } from 'axios'

import getDelayReqPromise from './index'

describe('getDelayReqPromise helper', () => {
  it('should run', done => {
    getDelayReqPromise({
      config: {
        start: Date.now(),
      },
    } as AxiosResponse).then(done)
  })
})
