import { TAction, ActionName, TRemoteData, PageKey } from 'utils/index'

const {
  StoreUser,
  StoreProfileData,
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
  topQuestions: {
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
    case StoreNewQuestionData:
      return {
        ...state,
        newQuestion: payload,
      }
    //
    case StoreQuestionsData:
    case StoreUpdatedQuestion:
      const { data, currentPageKey } = payload
      const fieldName = currentPageKey === PageKey.HomePage ? 'topQuestions' : 'questions'

      if (action.type === ActionName.StoreQuestionsData) {
        return {
          ...state,
          [fieldName]: data,
        }
      } else if (action.type === ActionName.StoreUpdatedQuestion) {
        return {
          ...state,
          [fieldName]: {
            ...state[fieldName],
            data: state[fieldName].data.map(item => (item._id === data._id ? data : item)),
          },
        }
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
        topQuestions: {
          count: 0,
          data: [],
        },
      }
    //
    default:
      return state
  }
}
