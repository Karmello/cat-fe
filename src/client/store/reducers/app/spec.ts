import { ActionName, PageKey } from 'utils/index'
import reducer from './index'

describe('app reducer', () => {
  //
  it('should return initial state', () => {
    expect(reducer(undefined, { type: 'TYPE', payload: 100 })).toEqual({})
  })
  //
  it('should properly update state', () => {
    expect(reducer({}, { type: ActionName.SwitchPage, payload: PageKey.ErrorPage })).toEqual({
      currentPageKey: PageKey.ErrorPage,
    })
  })
  //
  it('should properly update state', () => {
    expect(reducer({}, { type: ActionName.ToggleLoading, payload: true })).toEqual({
      isLoading: true,
    })
  })
  //
  it('should properly update state', () => {
    expect(reducer({}, { type: ActionName.ToggleNoAccessModal, payload: false })).toEqual({
      showNoAccessModal: false,
    })
  })
  //
  it('should properly update state', () => {
    expect(reducer({}, { type: ActionName.SetAppModalQuestionId, payload: '1234' })).toEqual({
      appModalQuestionId: '1234',
    })
  })
})
