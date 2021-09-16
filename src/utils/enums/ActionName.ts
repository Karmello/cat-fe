enum ActionName {
  // http
  HttpRequest = 'HTTP_REQUEST',
  HttpRequestError = 'HTTP_REQUEST_ERROR',
  HttpResponse = 'HTTP_RESPONSE',
  HttpResponseError = 'HTTP_RESPONSE_ERROR',
  // app
  StoreStatsData = 'STORE_STATS_DATA',
  StoreAuthToken = 'STORE_AUTH_TOKEN',
  SetError = 'SET_ERROR',
  SwitchPage = 'SWITCH_PAGE',
  ToggleLoading = 'TOGGLE_LOADING',
  ToggleModal = 'TOGGLE_MODAL',
  ToggleSnackBar = 'TOGGLE_SNACK_BAR',
  ToggleMakingRequest = 'TOGGLE_MAKING_REQUEST',
  // form
  StoreFormState = 'STORE_FORM_STATE',
  ResetFormState = 'RESET_FORM_STATE',
  // page
  SwitchSettingsPageTab = 'SWITCH_SETTINGS_PAGE_TAB',
  // user
  StoreUser = 'STORE_USER',
  StoreProfileData = 'STORE_PROFILE_DATA',
  SetCurrentAccountStatus = 'SET_CURRENT_ACCOUNT_STATUS',
  // question
  StoreQuestionsData = 'STORE_QUESTIONS_DATA',
  StoreNewQuestionData = 'STORE_NEW_QUESTION_DATA',
  StoreUpdatedQuestion = 'STORE_UPDATED_QUESTION',
  ResetQuestionsData = 'RESET_QUESTIONS_DATA',
}

export default ActionName
