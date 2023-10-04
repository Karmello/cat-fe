import { render } from '@testing-library/react'

import { WithQueryClientProvider, WithFormProvider } from 'client/helpers'

import CountryAutocomplete from './country-autocomplete'

describe('UI building blocks / Form / CountryAutocomplete', () => {
  it('should render', () => {
    render(
      <WithQueryClientProvider>
        <WithFormProvider>
          <CountryAutocomplete isLoading={false} />
        </WithFormProvider>
      </WithQueryClientProvider>
    )
  })
})
