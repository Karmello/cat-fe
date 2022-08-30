import { render } from 'client/setup/test-utils'

import RootPage from './root-page'

describe('RootPage component', () => {
  it('should render', () => {
    const component = render(<RootPage />)
    expect(component).toBeDefined()
  })
})
