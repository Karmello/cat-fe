import { render, screen, waitFor } from '@testing-library/react'

import { getBlob, setBlob } from 'client/services'

import BucketImgLoader from './bucket-img-loader'

const mockReadFromBucket = jest.fn(src => {
  return Promise.resolve({ data: 'image', src })
})
const mockCreateObjectURL = jest.fn(() => 'blob:url')

jest.mock('client/aws', () => ({
  readFromBucket: (src: string) => mockReadFromBucket(src),
}))

URL.createObjectURL = mockCreateObjectURL

describe('UI building blocks / BucketImgLoader', () => {
  beforeEach(() => {
    mockReadFromBucket.mockClear()
    mockCreateObjectURL.mockClear()
  })

  it('should load an image', async () => {
    render(<BucketImgLoader src="src" />)
    expect(screen.getByTestId('default-image')).toBeDefined()
    await waitFor(() => {
      expect(mockReadFromBucket).toHaveBeenCalledTimes(1)
    })
    await waitFor(() => {
      expect(mockReadFromBucket).toHaveBeenCalledWith('src')
    })
    await waitFor(() => {
      expect(mockCreateObjectURL).toHaveBeenCalledTimes(1)
    })
    await waitFor(() => {
      expect(getBlob('src')).toBe('blob:url')
    })
  })

  it('should use an existing blob url', async () => {
    setBlob('src', 'url')
    render(<BucketImgLoader src="src" />)
    expect(screen.queryByTestId('loaded-image')).toBeDefined()
  })
})
