import { Action, ActionName, RemoteData } from 'client/utils'

const {
  StoreUser,
  StoreProfileData,
  StoreQuestionData,
  StoreQuestionsData,
  StoreStatsData,
  ResetQuestionsData,
} = ActionName

export const initialState = {
  user: null,
  question: null,
  questions: {
    count: 0,
    data: [],
  },
  stats: {
    count: {
      users: 0,
      questions: 0,
      answers: 0,
    },
  },
}

export default (state: RemoteData = initialState, action: Action) => {
  //
  const { payload } = action

  switch (action.type) {
    //
    case StoreStatsData:
      return {
        ...state,
        stats: payload,
      }
    //
    case StoreUser:
      return {
        ...state,
        user: payload,
      }
    //
    case StoreProfileData:
      return {
        ...state,
        profileData: payload,
      }
    //
    case StoreQuestionData:
      return {
        ...state,
        question: payload,
      }
    //
    case StoreQuestionsData:
      return {
        ...state,
        questions: payload,
      }
    //
    case ResetQuestionsData:
      return {
        ...state,
        question: null,
        questions: {
          count: 0,
          data: [],
        },
      }
    //
    default:
      return state
  }
}
