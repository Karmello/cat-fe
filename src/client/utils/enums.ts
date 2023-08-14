export enum ActionName {
  SetAccountStatus = 'SET_ACCOUNT_STATUS',
  SetNewQuestion = 'SET_NEW_QUESTION',
  SetPageState = 'SET_PAGE_STATE',
  SetUser = 'SET_USER',
  ToggleModal = 'TOGGLE_MODAL',
}

export enum Currency {
  PLN = 'PLN',
  USD = 'USD',
}

export enum Direction {
  Prev = 'PREV',
  Next = 'NEXT',
}

export enum FormName {
  AuthenticationForm = 'AUTHENTICATION_FORM',
  CreateQuestionForm = 'CREATE_QUESTION_FORM',
  QuestionSubmitForm = 'QUESTION_SUBMIT_FORM',
  RegistrationForm = 'REGISTRATION_FORM',
  RecoverPasswordForm = 'RECOVER_PASSWORD_FORM',
}

export enum ModalName {
  QuestionModal = 'QUESTION_MODAL',
  DeleteQuestionModal = 'DELETE_QUESTION_MODAL',
  TerminateQuestionModal = 'TERMINATE_QUESTION_MODAL',
  ReportQuestionModal = 'REPORT_QUESTION_MODAL',
  NoAccessModal = 'NO_ACCESS_MODAL',
  DeleteAccountModal = 'DELETE_ACCOUNT_MODAL',
}

export enum PageKey {
  RootPage = 'ROOT_PAGE',
  HomePage = 'HOME_PAGE',
  AuthPage = 'AUTH_PAGE',
  ProfilePage = 'PROFILE_PAGE',
  SettingsPage = 'SETTINGS_PAGE',
  AboutPage = 'ABOUT_PAGE',
  CreateQuestionPage = 'CREATE_QUESTION_PAGE',
  BrowseQuestionsPage = 'BROWSE_QUESTIONS_PAGE',
  RandomQuestionPage = 'RANDOM_QUESTION_PAGE',
  QuestionPage = 'QUESTION_PAGE',
}
