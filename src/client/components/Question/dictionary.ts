export default {
  header: {
    avatar: 'Q',
    title: {
      new: 'New question',
      existing: 'Question',
    },
    subheader: {
      desing: 'Design',
      preview: 'Preview',
      existing: (id: string) => `#${id}`,
    },
  },
  question: {
    label: 'Your question',
  },
  answers: {
    label: 'Answer',
    buttons: {
      add: 'Add',
      remove: 'Remove',
    },
  },
  options: {
    choiceMode: {
      single: 'Single choice mode',
      multiple: 'Multiple choice mode',
    },
  },
  actions: {
    preview: 'Preview',
    reset: 'Reset',
    back: 'Back',
    create: 'Create',
    answer: 'Answer',
  },
  errorMsgs: {
    required: 'Required field',
    wrongLength: (max: number) => `Must be ${max} characters or less`,
  },
}
