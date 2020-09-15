import Imgs from './index'

describe('Imgs class', () => {
  //
  it('set and get', () => {
    Imgs.set('src', 'url')
    expect(Imgs.get('src')).toEqual('url')
  })

  it('remove and get', () => {
    Imgs.remove('src')
    expect(Imgs.get('src')).toBeUndefined()
  })
})
