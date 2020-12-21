export default {
  question: {
    header: {
      title: {
        questionNo: (i: number) => `${i + 1}`,
        newQuestion: "You've just asked",
      },
      dropdown: {
        label: 'Options',
        items: {
          share: 'Share',
          watch: 'Watch',
          unwatch: 'Unwatch',
          report: 'Report',
          delete: 'Delete',
          back: 'Back',
        },
      },
    },
    content: {
      totalVotes: (total: number) => `${total}x in total`,
    },
  },
  deleteQuestion: {
    header: 'Warning',
    description: "You're about to delete your question. Are you sure you wanna do this ?",
  },
  noAccess: {
    header: 'Info',
    description: {
      actionNotAllowedReasonOne:
        "Sorry, you're not allowed to do this. Please register or log in first.",
      actionNotAllowedReasonTwo:
        "Sorry, you're not allowed to do this. Please activate your account first.",
    },
  },
  buttons: {
    answer: 'Answer the question',
    back: 'Back',
    delete: 'Delete',
    close: 'Close',
  },
}
