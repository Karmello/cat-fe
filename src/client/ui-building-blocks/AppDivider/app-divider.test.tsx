import { render, screen } from '@testing-library/react'
import AppDivider from './app-divider'

describe('UI building blocks / AppDivider', () => {
  it('should render AppDivider component with default props', () => {
    render(<AppDivider />)
    const appDivider = screen.getByTestId('app-divider')
    expect(appDivider).toBeInTheDocument()
    expect(appDivider).toHaveClass('appDivider')
    expect(appDivider).toHaveClass('medium')
    expect(appDivider).not.toHaveClass('border_normal')
  })

  it('should render AppDivider component with custom size and border', () => {
    render(<AppDivider size="small" border />)
    const appDivider = screen.getByTestId('app-divider')
    expect(appDivider).toBeInTheDocument()
    expect(appDivider).toHaveClass('appDivider')
    expect(appDivider).toHaveClass('small')
    expect(appDivider).toHaveClass('border_normal')
  })
})
