import getCroppedImg from './index'

const createImage = jest.fn(() => Promise.resolve(new Image(100, 100)))

jest.mock('./../createImg', () => ({
  __esModule: true,
  default: () => createImage(),
}))

describe('getCroppedImg', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  it('should run', async done => {
    const x = await getCroppedImg('image.png', { width: 100, height: 100, x: 0, y: 0 })
    expect(x).toEqual('data:image/png;base64,00')
    expect(createImage).toHaveBeenCalledTimes(2)
    done()
  })

  it('should run when rotation passed', async done => {
    const x = await getCroppedImg('image.png', { width: 100, height: 100, x: 0, y: 0 }, 90)
    expect(x).toEqual('data:image/png;base64,00')
    expect(createImage).toHaveBeenCalledTimes(2)
    done()
  })
})
