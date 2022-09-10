import { Action, ActionName, PageKey } from 'client/utils'

const { SetBrowseQuestionsFilter, SetBrowseQuestionsUserFilter, SetSettingsTabNo } =
  ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetBrowseQuestionsFilter:
      return {
        ...state,
        browseQuestionsFilter: payload,
      }
    case SetBrowseQuestionsUserFilter:
      return {
        ...state,
        browseQuestionsUserFilter: payload,
      }
    case SetSettingsTabNo:
      return {
        ...state,
        settingsTabNo: payload,
      }
    default:
      return state
  }
}
