import rootController from 'server/controllers/root/index'

const promiseMock = jest.fn()
const end = jest.fn()

const res = {
  send: jest.fn(),
  status: jest.fn(() => ({
    end,
  })),
}

jest.mock('./getTemplateString', () => () => promiseMock())

describe('root controller', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  it('should run success callbacks', done => {
    promiseMock.mockImplementationOnce(() => Promise.resolve('data'))
    rootController({}, res)
    setTimeout(() => {
      expect(promiseMock).toHaveBeenCalledTimes(1)
      expect(res.send).toHaveBeenCalledWith('data')
      done()
    }, 1000)
  })

  it('should run failure callback', done => {
    promiseMock.mockImplementationOnce(() => Promise.reject('error'))
    rootController({}, res)
    setTimeout(() => {
      expect(promiseMock).toHaveBeenCalledTimes(1)
      expect(res.status).toHaveBeenCalledTimes(1)
      expect(res.status).toHaveBeenCalledWith(404)
      expect(end).toHaveBeenCalledTimes(1)
      expect(end).toHaveBeenCalledWith(JSON.stringify('error'))
      done()
    }, 1000)
  })
})
