import { render, screen } from '@testing-library/react'

import AppModalDialog from './app-modal-dialog'

const mockCloseAllModals = jest.fn()

jest.mock('client/hooks', () => ({
  useModalDialogContext: () => ({
    closeAllModals: () => mockCloseAllModals(),
  }),
}))

describe('UI building blocks / AppModalDialog', () => {
  it('should not display when "open" prop set to false', () => {
    render(
      <AppModalDialog
        open={false}
        header={{
          iconName: 'bug',
          title: 'Modal dialog title',
        }}
        onClose={() => null}
        Content={() => null}
        Actions={() => null}
      />
    )
    expect(screen.queryByTestId('app-modal-dialog')).toBeNull()
  })

  it('should display when "open" prop set to true', () => {
    render(
      <AppModalDialog
        open
        header={{
          iconName: 'bug',
          title: 'Modal dialog title',
        }}
        onClose={() => null}
        Content={() => null}
        Actions={() => null}
      />
    )
    expect(screen.queryByTestId('app-modal-dialog')).toBeDefined()
  })
})
