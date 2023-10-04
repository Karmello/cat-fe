import { useEffect } from 'react'
import { render } from '@testing-library/react'
import { waitFor } from '@testing-library/dom'
import fetchMock from 'jest-fetch-mock'

import { WithQueryClientProvider } from 'client/helpers'

import useCreateAnswer from './useCreateAnswer'

const Component = () => {
  const { mutate } = useCreateAnswer()

  useEffect(() => {
    mutate({
      questionId: '1234',
      formValues: {
        votes: { 0: true, 1: false, 2: true },
      },
    })
  }, [mutate])

  return null
}

const url = '/api/answer/create?questionId=1234'

const req = {
  body: '[0,2]',
  headers: {
    'Content-Type': 'application/json',
    'atw-x-auth-token': '',
    language: 'EN',
  },
  method: 'POST',
}

describe('API / useCreateAnswer', () => {
  beforeEach(() => {
    fetchMock.mockClear()
  })

  it('should return 200', async () => {
    fetchMock.mockResponseOnce(() =>
      Promise.resolve({
        status: 200,
        body: JSON.stringify({
          answer: {
            _id: '1234',
          },
        }),
      })
    )

    render(
      <WithQueryClientProvider>
        <Component />
      </WithQueryClientProvider>
    )

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(url, expect.objectContaining(req))
    })
  })

  it('should return 400', async () => {
    fetchMock.mockResponseOnce(() =>
      Promise.resolve({
        status: 400,
        body: JSON.stringify({ msg: { code: 'SOMETHING_WENT_WRONG', type: 'error' } }),
      })
    )

    render(
      <WithQueryClientProvider>
        <Component />
      </WithQueryClientProvider>
    )

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(url, expect.objectContaining(req))
    })
  })
})
