import rootController from './index'

const req = {
  url: '/url',
}

const res = {
  send: jest.fn(),
}

describe('root controller', () => {
  it('should run', done => {
    rootController(req, res)
    setTimeout(() => {
      expect(res.send).toHaveBeenCalledTimes(1)
      done()
    }, 1000)
  })
})
