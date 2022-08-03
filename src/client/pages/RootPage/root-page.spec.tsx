import { render } from 'client/setup/test-utils'
import { getStore } from 'client/store'
import { PageKey } from 'client/utils'

import RootPage from './root-page'

describe('RootPage component', () => {
  it('should navigate to auth-page', () => {
    render(<RootPage />)
    expect(getStore().getState().app.currenPageKey === PageKey.AuthPage)
  })
})
