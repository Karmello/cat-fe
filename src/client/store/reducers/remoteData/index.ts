import { TAction, ActionName, TRemoteData } from 'utils/index'

const {
  StoreUser,
  StoreProfileUser,
  StoreNewQuestionData,
  StoreQuestionsData,
  StoreStatsData,
  ResetQuestionsData,
  StoreUpdatedQuestion,
} = ActionName

export const initialState = {
  user: null,
  newQuestion: null,
  questions: {
    count: 0,
    data: [],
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
}

export default (state: TRemoteData = initialState, action: TAction) => {
  //
  const { payload } = action

  switch (action.type) {
    //
    case StoreUser:
      return {
        ...state,
        user: payload,
      }
    //
    case StoreProfileUser:
      return {
        ...state,
        profileUser: payload,
      }
    //
    case StoreNewQuestionData:
      return {
        ...state,
        newQuestion: payload,
      }
    //
    case StoreQuestionsData:
      return {
        ...state,
        questions: payload,
      }
    //
    case StoreStatsData:
      return {
        ...state,
        stats: payload,
      }
    //
    case ResetQuestionsData:
      return {
        ...state,
        newQuestion: null,
        questions: {
          count: 0,
          data: [],
        },
      }
    //
    case StoreUpdatedQuestion:
      return {
        ...state,
        questions: {
          ...state.questions,
          data: state.questions.data.map((item, i) => (item._id === payload._id ? payload : item)),
        },
      }
    //
    default:
      return state
  }
}
