import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    buttons: {
      answer: 'Answer',
      back: 'Back',
      delete: 'Delete',
      close: 'Close',
      report: 'Report',
      proceed: 'Proceed',
      vote: 'Vote',
      cancel: 'Cancel',
      clear: 'Clear',
      reset: 'Reset',
      deactivate: 'Deactivate',
      save: 'Save',
      preview: 'Preview',
      terminate: 'Terminate',
      share: 'Share',
      create: 'Create',
      more: 'More',
    },
    errors: {
      somethingWentWrong: 'Something went wrong !',
      requestTimeout: 'Request timeout !',
      noSuchUser: 'No such user',
    },
    sex: {
      female: 'Female',
      male: 'Male',
    },
    info: {
      nothingToDisplay: 'Nothing to display',
    },
    validation: {
      required: 'is required',
      minLength: 'must be {{ min }} characters at min',
      maxLength: 'must be {{ max }} characters at max',
      invalid: 'is invalid',
      invalidChars: 'contains invalid character(s)',
    },
    question: {
      selectExactly_one: 'Select exactly {{ count }} answer',
      selectExactly_other: 'Select exactly {{ count }} answers',
      selectBetween: 'Select between {{ min }} and {{ max }} answers',
    },
  },
}
