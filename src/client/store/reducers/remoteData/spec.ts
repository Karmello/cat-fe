import { ActionName } from 'utils/index'
import { dbUserMock, dbQuestionMock, dbStatsMock } from 'mocks/index'
import reducer, { initialState } from './index'

describe('remoteData reducer', () => {
  //
  it('default action', () => {
    expect(reducer(undefined, { type: 'TYPE', payload: 100 })).toEqual(initialState)
  })
  //
  it('StoreUser', () => {
    expect(reducer(initialState, { type: ActionName.StoreUser, payload: dbUserMock })).toEqual({
      ...initialState,
      user: dbUserMock,
    })
  })
  //
  it('StoreProfileData', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreProfileData, payload: dbUserMock })
    ).toEqual({
      ...initialState,
      profileData: dbUserMock,
    })
  })
  //
  it('StoreNewQuestionDatae', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreNewQuestionData, payload: dbQuestionMock })
    ).toEqual({
      ...initialState,
      newQuestion: dbQuestionMock,
    })
  })
  //
  it('StoreQuestionsData', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreQuestionsData, payload: [dbQuestionMock] })
    ).toEqual({
      ...initialState,
      questions: [dbQuestionMock],
    })
  })
  //
  it('StoreStatsData', () => {
    expect(
      reducer(initialState, { type: ActionName.StoreStatsData, payload: dbStatsMock })
    ).toEqual({
      ...initialState,
      stats: dbStatsMock,
    })
  })
  //
  it('ResetQuestionsData', () => {
    expect(
      reducer(
        {
          user: null,
          newQuestion: dbQuestionMock,
          questions: {
            count: 1,
            data: [dbQuestionMock],
          },
          stats: {
            count: {
              users: 0,
              questions: 0,
              answers: 0,
              females: 0,
              males: 0,
            },
          },
        },
        { type: ActionName.ResetQuestionsData }
      )
    ).toEqual(initialState)
  })
  //
  it('StoreUpdatedQuestion', () => {
    expect(
      reducer(
        {
          questions: {
            count: 2,
            data: [dbQuestionMock, { ...dbQuestionMock, _id: '8888' }],
          },
          stats: {
            count: {
              users: 0,
              questions: 0,
              answers: 0,
              females: 0,
              males: 0,
            },
          },
        },
        {
          type: ActionName.StoreUpdatedQuestion,
          payload: { ...dbQuestionMock, answeredTimes: 1000 },
        }
      )
    ).toEqual({
      questions: {
        count: 2,
        data: [
          { ...dbQuestionMock, answeredTimes: 1000 },
          { ...dbQuestionMock, answeredTimes: 300, _id: '8888' },
        ],
      },
      stats: {
        count: {
          users: 0,
          questions: 0,
          answers: 0,
          females: 0,
          males: 0,
        },
      },
    })
  })
})
