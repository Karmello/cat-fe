import { ActionName } from 'utils/index'
import { dbUserMock, dbQuestionMock } from 'mocks/index'
import reducer, { initialState } from './index'

describe('remoteData reducer', () => {
  //
  it('should return initial state', () => {
    expect(reducer(undefined, { type: 'TYPE', payload: 100 })).toEqual(initialState)
  })
  //
  it('should properly update state', () => {
    expect(reducer(initialState, { type: ActionName.StoreUser, payload: dbUserMock })).toEqual({
      ...initialState,
      user: dbUserMock,
    })
  })
  //
  it('should properly update state', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreFreshQuestionData, payload: dbQuestionMock })
    ).toEqual({
      ...initialState,
      freshQuestion: dbQuestionMock,
    })
  })
  //
  it('should properly update state', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreQuestionsData, payload: [dbQuestionMock] })
    ).toEqual({
      ...initialState,
      questions: [dbQuestionMock],
    })
  })
  //
  it('should properly update state', () => {
    expect(
      reducer(
        {
          user: null,
          freshQuestion: dbQuestionMock,
          questions: {
            count: 1,
            data: [dbQuestionMock],
          },
        },
        { type: ActionName.ResetQuestionsData }
      )
    ).toEqual(initialState)
  })
  //
  it('should properly update state', () => {
    expect(
      reducer(
        {
          questions: {
            count: 1,
            data: [dbQuestionMock],
          },
        },
        {
          type: ActionName.StoreUpdatedQuestion,
          payload: { ...dbQuestionMock, answeredTimes: 1000 },
        }
      )
    ).toEqual({
      questions: {
        count: 1,
        data: [{ ...dbQuestionMock, answeredTimes: 1000 }],
      },
    })
  })
})
