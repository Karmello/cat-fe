import base64ToFile from './index'

const base64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEBLAEsAAD/2wBDAAICAgICAQICAgIDAgID'

describe('base64ToFile helper method', () => {
  it('should return proper File object', () => {
    const file = base64ToFile(base64, 'file.png')
    expect(file.name).toEqual('file.png')
    expect(file.type).toEqual('image/jpeg')
  })
})
