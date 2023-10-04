import { render } from '@testing-library/react'

import { WithFormProvider } from 'client/helpers'

import SexCheckbox from './sex-checkbox'

describe('UI building blocks / Form / SexCheckbox', () => {
  it('should render', () => {
    render(
      <WithFormProvider>
        <SexCheckbox isLoading={false} />
      </WithFormProvider>
    )
  })
})
