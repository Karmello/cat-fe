import moxios from 'moxios'

import { api } from 'client/http/index'
import createStore from 'client/store/index'
import getTemplateString from './index'

const readFileCb = jest.fn()

jest.mock('fs', () => ({
  readFile: (path, encoding, cb) => readFileCb(cb),
}))

describe('getTemplateString method', () => {
  //
  let store

  beforeAll(() => {
    moxios.install(api)
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    })
  })

  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterAll(() => moxios.uninstall())

  it('should make http request', done => {
    process.env.PUBLIC_URL = 'http://localhost:3000'
    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({
        status: 200,
        response: { data: 'data' },
      })
    })
    getTemplateString(store).then(res => {
      expect(res).toBeDefined()
      expect(typeof res).toEqual('string')
      done()
    })
  })

  it('should use fs module', done => {
    process.env.PUBLIC_URL = ''
    readFileCb.mockImplementationOnce(cb => cb('error', null))
    getTemplateString(store).then(undefined, err => {
      expect(err).toEqual('error')
      done()
    })
  })

  it('should use fs module', done => {
    process.env.PUBLIC_URL = ''
    readFileCb.mockImplementationOnce(cb => cb(null, 'data'))
    getTemplateString(store).then(res => {
      expect(res).toEqual('data')
      done()
    })
  })
})
