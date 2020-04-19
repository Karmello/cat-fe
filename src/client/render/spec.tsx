import render from './index'

describe('render method', () => {
  //
  beforeAll(() => {
    const rootDiv = document.createElement('div')
    rootDiv.setAttribute('id', 'root')
    document.body.appendChild(rootDiv)
  })

  it('should run when no state provided', () => {
    render()
  })

  it('should run when state provided', () => {
    const initialStateElement = document.createElement('div')
    initialStateElement.setAttribute('id', 'initialState')
    initialStateElement.innerHTML = '{"x":"100"}'
    const rootDiv = document.getElementById('root')
    rootDiv.appendChild(initialStateElement)
    render()
  })
})
