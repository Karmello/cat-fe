import { render, screen } from '@testing-library/react'

import { Theme } from 'client/utils'

import AppPlaceHolder from './app-place-holder'

describe('UI building blocks / AppPlaceHolder', () => {
  it('should render children when loading is false', () => {
    render(
      <AppPlaceHolder loading={false}>
        <div>Child Component</div>
      </AppPlaceHolder>
    )
    const childComponent = screen.getByText('Child Component')
    expect(childComponent).toBeInTheDocument()
  })

  it('should render Placeholder component when loading is true', () => {
    render(
      <AppPlaceHolder loading={true}>
        <div>Child Component</div>
      </AppPlaceHolder>
    )
    const placeholder = screen.getByTestId('app-placeholder')
    expect(placeholder).toBeInTheDocument()
    expect(placeholder).toHaveClass('appPlaceHolder')
  })

  it('should render Placeholder component with custom width', () => {
    render(
      <AppPlaceHolder loading={true} width="50%">
        <div>Child Component</div>
      </AppPlaceHolder>
    )
    const placeholder = screen.getByTestId('app-placeholder')
    expect(placeholder).toBeInTheDocument()
    expect(placeholder).toHaveStyle({ width: '50%' })
  })

  it('should render Placeholder component with custom theme', () => {
    render(
      <AppPlaceHolder loading={true} theme={Theme.dark}>
        <div>Child Component</div>
      </AppPlaceHolder>
    )
    const placeholder = screen.getByTestId('app-placeholder')
    expect(placeholder).toBeInTheDocument()
    expect(placeholder).toHaveClass('appPlaceHolder')
    expect(placeholder).toHaveClass('inverted')
  })
})
