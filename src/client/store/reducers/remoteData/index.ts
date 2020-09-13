import { TAction, ActionName, TRemoteData } from 'utils/index'

const {
  StoreUser,
  StoreProfileUser,
  StoreFreshQuestionData,
  StoreQuestionsData,
  StoreStatsData,
  ResetQuestionsData,
  StoreUpdatedQuestion,
} = ActionName

export const initialState = {
  user: null,
  freshQuestion: null,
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
    case StoreFreshQuestionData:
      return {
        ...state,
        freshQuestion: payload,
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
        freshQuestion: null,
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
