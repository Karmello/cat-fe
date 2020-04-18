export default {
  header: {
    avatar: 'Q',
    title: {
      createQuestion: 'New question',
      previewQuestion: 'New question (preview)',
      answerQuestion: (id: string) => `Question #${id}`,
    },
    subheader: {
      createQuestion: 'Ask the World anything you want !',
      previewQuestion: 'Ask the World anything you want !',
      answerQuestion: 'Contribute to the question',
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
    required: 'Required',
    wrongLength: (max: number) => `Must be ${max} characters or less`,
  },
}
