import renderer from 'react-test-renderer'

import FluidMenu from './fluid-menu'

describe('FluidMenu', () => {
  it('matches snapshot', () => {
    const tree = renderer.create(<FluidMenu>child</FluidMenu>).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
