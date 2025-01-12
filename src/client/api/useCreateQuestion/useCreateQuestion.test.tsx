import { useEffect } from 'react'
import { render } from '@testing-library/react'
import { waitFor } from '@testing-library/dom'
import fetchMock from 'jest-fetch-mock'

import { IQuestion, QuestionType } from 'cat-shared/utils'
import { WithQueryClientProvider } from 'client/helpers'

import useCreateQuestion from './useCreateQuestion'

const payload = {
  type: QuestionType.SingleChoice,
  categories: ['sport'],
  text: 'Ronaldo or Messi ?',
  options: ['CR9', 'Leo'],
  selectableOptions: { exact: 1 },
  canBeReanswered: false,
} as IQuestion

const Component = () => {
  const { mutate } = useCreateQuestion()

  useEffect(() => {
    mutate(payload)
  }, [mutate])

  return null
}

const url = '/api/question/create'

const req = {
  body: JSON.stringify(payload),
  headers: {
    'Content-Type': 'application/json',
    'atw-x-auth-token': '',
    language: 'EN',
  },
  method: 'POST',
}

describe('API / useCreateQuestion', () => {
  beforeEach(() => {
    fetchMock.mockClear()
  })

  it('should return 200', async () => {
    fetchMock.mockResponseOnce(() =>
      Promise.resolve({
        status: 200,
        body: JSON.stringify({
          question: {
            _id: '651db4b31dc03376a935fe88',
            createdAt: 1696445619937,
            creatorId: '5f1323de496a686a844eb086',
            ...payload,
          },
          msg: {
            code: 'QUESTION_CREATED',
            type: 'success',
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
