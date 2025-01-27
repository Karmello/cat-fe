import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { ModalDialogContextProvider } from 'client/hooks'

import NoAccessModal from './no-access-modal'

describe('NoAccessModal', () => {
  it('should render', async () => {
    render(
      <MemoryRouter>
        <ModalDialogContextProvider value={{ showNoAccessModal: true }}>
          <NoAccessModal />
        </ModalDialogContextProvider>
      </MemoryRouter>
    )
    await waitFor(() => {
      screen.getAllByTestId('app-modal-dialog')
    })
  })
})
