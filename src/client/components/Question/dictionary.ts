export default {
  header: {
    avatar: 'Q',
    title: {
      standard: 'New question',
      preview: 'New question (preview)',
    },
    subheader: 'Ask the World anything you want !',
  },
  question: {
    label: 'Your question',
  },
  answers: {
    label: 'Answer',
    add: 'Add',
    remove: 'Remove',
  },
  options: {
    choiceMode: {
      single: 'Single choice mode',
      multiple: 'Multiple choice mode',
    },
  },
  buttonGroup: {
    preview: 'Preview',
    reset: 'Reset',
    back: 'Back',
    submit: 'Create',
  },
  errorMsgs: {
    required: 'Required',
    wrongLength: (max: number) => `Must be ${max} characters or less`,
  },
}
