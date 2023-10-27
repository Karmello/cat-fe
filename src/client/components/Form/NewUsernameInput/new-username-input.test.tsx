import { render } from '@testing-library/react'

import { WithFormProvider } from 'client/helpers'

import NewUsernameInput from './new-username-input'

describe('UI building blocks / Form / NewUsernameInput', () => {
  it('should render', () => {
    render(
      <WithFormProvider>
        <NewUsernameInput isLoading={false} apiErrors={null} />
      </WithFormProvider>
    )
  })
})
