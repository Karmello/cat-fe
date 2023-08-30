import { render, screen, fireEvent } from '@testing-library/react'

import ModalDialog from './modal-dialog'

const mockCloseAllModals = jest.fn()

jest.mock('client/hooks', () => ({
  useModalDialogContext: () => ({
    closeAllModals: () => mockCloseAllModals(),
  }),
}))

describe('UI building blocks / ModalDialog', () => {
  it('should not display when "open" prop set to false', () => {
    render(
      <ModalDialog
        open={false}
        iconName="bug"
        title="Modal dialog title"
        onClose={() => null}
        Content={() => null}
        Actions={() => null}
      />
    )
    expect(screen.queryByTestId('modal-dialog')).toBeNull()
  })

  it('should display when "open" prop set to true', () => {
    render(
      <ModalDialog
        open
        iconName="bug"
        title="Modal dialog title"
        onClose={() => null}
        Content={() => null}
        Actions={() => null}
      />
    )
    expect(screen.queryByTestId('modal-dialog')).toBeDefined()
  })

  it('should call "closeAllModals" function', () => {
    render(
      <ModalDialog
        open
        iconName="bug"
        title="Modal dialog title"
        onClose={() => null}
        Content={() => null}
        Actions={() => null}
      />
    )
    fireEvent(window, new window.PopStateEvent('popstate'))
    expect(screen.queryByTestId('modal-dialog')).toBeDefined()
    expect(mockCloseAllModals).toHaveBeenCalledTimes(1)
  })
})
