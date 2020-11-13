import { AxiosError } from 'axios'
import getHandleApiErrorMethod from './index'

const setApiErrors = jest.fn()

describe('getHandleApiErrorMethod helper method', () => {
  it('should call setApiErrors with proper argument', () => {
    getHandleApiErrorMethod(setApiErrors)({
      response: {
        data: {
          username: {
            message: 'invalid username',
          },
        },
      },
    } as AxiosError)
    expect(setApiErrors).toHaveBeenCalledWith({ username: 'invalid username' })
  })
})
