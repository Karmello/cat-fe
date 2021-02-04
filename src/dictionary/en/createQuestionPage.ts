export default {
  header: 'Create new question',
  fields: {
    yourQuestion: 'Your question',
    maxSelectableAnswers: 'Max selectable answers:',
    numOfAnswers: 'Number of answers:',
    multipleChoiceMode: 'Multiple choice mode',
    answerNumber: (no: number): string => `Answer ${no}`,
  },
  buttons: {
    preview: 'Preview',
    create: 'Create',
    back: 'Back',
    add: 'Add',
    remove: 'Remove',
    clear: 'Clear',
  },
  loader: 'Submitting ...',
  preview: {
    info: (maxSelectable: number) =>
      `This is how your question will look like. It will be possible to select ${maxSelectable} answer${
        maxSelectable > 1 ? 's.' : '.'
      }`,
  },
}
