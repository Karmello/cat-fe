import { useEffect } from 'react'
import { render } from '@testing-library/react'
import { waitFor } from '@testing-library/dom'
import fetchMock from 'jest-fetch-mock'

import { AuthType } from 'client/utils'
import { WithQueryClientProvider } from 'client/helpers'

import useAuthenticateUser from './useAuthenticateUser'

const mockOnSuccess = jest.fn()
const mockOnError = jest.fn()

const Component = ({ authType }: { authType: AuthType }) => {
  const { mutate } = useAuthenticateUser({
    authType,
    onSuccess: mockOnSuccess,
    onError: mockOnError,
  })

  useEffect(() => {
    if (authType === 'TOKEN') {
      mutate({ token: 'fakeToken' })
    } else {
      mutate({ credentials: { username: 'username', password: 'password' } })
    }
  }, [mutate, authType])

  return null
}

describe('API / useAuthenticateUser', () => {
  beforeEach(() => {
    mockOnSuccess.mockClear()
    mockOnError.mockClear()
  })

  describe('auth with token', () => {
    it('should return 200 when authenticating with token', async () => {
      fetchMock.mockResponseOnce(() =>
        Promise.resolve({
          status: 200,
          body: JSON.stringify({
            user: {
              _id: '1234',
            },
          }),
        })
      )

      render(
        <WithQueryClientProvider>
          <Component authType="TOKEN" />
        </WithQueryClientProvider>
      )

      await waitFor(() => {
        expect(mockOnSuccess).toHaveBeenCalledTimes(1)
      })

      await waitFor(() => {
        expect(mockOnError).toHaveBeenCalledTimes(0)
      })
    })

    it('should return 401 when authenticating with token', async () => {
      fetchMock.mockResponseOnce(() =>
        Promise.resolve({
          status: 401,
          body: JSON.stringify({ msg: { code: 'AUTHENTICATION_FAILED', type: 'warn' } }),
        })
      )

      render(
        <WithQueryClientProvider>
          <Component authType="TOKEN" />
        </WithQueryClientProvider>
      )

      await waitFor(() => {
        expect(mockOnSuccess).toHaveBeenCalledTimes(0)
      })

      await waitFor(() => {
        expect(mockOnError).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('auth with credentials', () => {
    it('should return 200 when authenticating with credentials', async () => {
      fetchMock.mockResponseOnce(() =>
        Promise.resolve({
          status: 200,
          body: JSON.stringify({
            user: {
              _id: '1234',
            },
          }),
        })
      )

      render(
        <WithQueryClientProvider>
          <Component authType="CREDENTIALS" />
        </WithQueryClientProvider>
      )

      await waitFor(() => {
        expect(mockOnSuccess).toHaveBeenCalledTimes(1)
      })

      await waitFor(() => {
        expect(mockOnError).toHaveBeenCalledTimes(0)
      })
    })

    it('should return 401 when authenticating with credentials', async () => {
      fetchMock.mockResponseOnce(() =>
        Promise.resolve({
          status: 401,
          body: JSON.stringify({ msg: { code: 'AUTHENTICATION_FAILED', type: 'warn' } }),
        })
      )

      render(
        <WithQueryClientProvider>
          <Component authType="CREDENTIALS" />
        </WithQueryClientProvider>
      )

      await waitFor(() => {
        expect(mockOnSuccess).toHaveBeenCalledTimes(0)
      })

      await waitFor(() => {
        expect(mockOnError).toHaveBeenCalledTimes(1)
      })
    })
  })
})
