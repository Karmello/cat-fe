import { render, screen, waitFor } from '@testing-library/react'

import { ModalDialogContextProvider } from 'client/hooks'

import NoAccessModal from './no-access-modal'

describe('NoAccessModal', () => {
  it('should render', async () => {
    render(
      <ModalDialogContextProvider value={{ showNoAccessModal: true }}>
        <NoAccessModal />
      </ModalDialogContextProvider>
    )
    await waitFor(() => {
      screen.getAllByTestId('no-access-modal-content')
    })
  })
})
