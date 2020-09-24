import getCroppedImg from './index'

describe('getCroppedImg', () => {
  it('should run', () => {
    getCroppedImg('image.png', { width: 100, height: 100, x: 0, y: 0 })
  })
})
