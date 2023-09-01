import { setBlob, getBlob, removeBlob, removeAllBlobs } from './avatarBlobs'

describe('services / avatarBlobs', () => {
  it('should not find blob', () => {
    expect(getBlob('src')).toBeUndefined()
  })

  it('should find blob', () => {
    setBlob('src', 'blob')
    expect(getBlob('src')).toBe('blob')
  })

  it('should remove blob', () => {
    setBlob('src', 'blob')
    expect(getBlob('src')).toBe('blob')
    removeBlob('src')
    expect(getBlob('src')).toBeUndefined()
  })

  it('should remove all blobs', () => {
    setBlob('src1', 'blob1')
    setBlob('src2', 'blob2')
    expect(getBlob('src1')).toBe('blob1')
    expect(getBlob('src2')).toBe('blob2')
    removeAllBlobs()
    expect(getBlob('src1')).toBeUndefined()
    expect(getBlob('src1')).toBeUndefined()
  })
})
