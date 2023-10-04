import { render } from '@testing-library/react'

import { WithFormProvider } from 'client/helpers'

import NewEmailInput from './new-email-input'

describe('UI building blocks / Form / NewEmailInput', () => {
  it('should render', () => {
    render(
      <WithFormProvider>
        <NewEmailInput isLoading={false} apiErrors={null} />
      </WithFormProvider>
    )
  })
})
