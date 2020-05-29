import getDelayReqPromise from './index'

describe('getDelayReqPromise helper', () => {
  it('should run', done => {
    getDelayReqPromise().then(done)
  })
})
