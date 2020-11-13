import readFromBucket from './index'

jest.mock('client/store', () => ({
  getStore: () => ({
    dispatch: jest.fn(),
    getState: () => ({
      environment: {
        AWS_ACCESS_KEY_ID: 'AWS_ACCESS_KEY_ID',
        AWS_SECRET_ACCESS_KEY: 'AWS_SECRET_ACCESS_KEY',
      },
    }),
  }),
}))

describe('readFromBucket method', () => {
  it('should run', () => {
    readFromBucket('http://url.com')
  })
})
