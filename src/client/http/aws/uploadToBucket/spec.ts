import uploadToBucket from './index'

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

describe('uploadToBucket method', () => {
  it('should run', () => {
    uploadToBucket('http://url.com', 'data')
  })
})
