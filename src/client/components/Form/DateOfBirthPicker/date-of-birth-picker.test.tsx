import { render } from '@testing-library/react'

import { WithFormProvider } from 'client/helpers'

import DateOfBirthPicker from './date-of-birth-picker'

describe('UI building blocks / Form / DateOfBirthPicker', () => {
  it('should render', () => {
    render(
      <WithFormProvider>
        <DateOfBirthPicker isLoading={false} />
      </WithFormProvider>
    )
  })
})
