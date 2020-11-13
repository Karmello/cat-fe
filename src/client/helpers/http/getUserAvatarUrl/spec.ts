import getUserAvatarUrl from './index'

jest.mock('client/store', () => ({
  getStore: () => ({
    dispatch: jest.fn(),
    getState: () => ({
      environment: {
        AWS_BUCKET_URL: '/url',
      },
    }),
  }),
}))

describe('getUserAvatarUrl helper', () => {
  it('should return proper url', () => {
    expect(getUserAvatarUrl('1234')).toEqual('/url/1234/avatar.png')
  })
})
