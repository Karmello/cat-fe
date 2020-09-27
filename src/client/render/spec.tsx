import render, { getHistory } from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

describe('render method', () => {
  //
  beforeAll(() => {
    const rootDiv = document.createElement('div')
    rootDiv.setAttribute('id', 'root')
    document.body.appendChild(rootDiv)
  })

  afterAll(() => jest.clearAllMocks())

  it('should run when no state provided', () => {
    render()
  })

  it('should run when state provided', () => {
    const initialStateElement = document.createElement('div')
    initialStateElement.setAttribute('id', 'initialState')
    initialStateElement.innerHTML = '{"environment":{}}'
    const rootDiv = document.getElementById('root')
    rootDiv.appendChild(initialStateElement)
    render()
  })

  it('should run getHistory method', () => {
    expect(getHistory()).toBeDefined()
  })
})
