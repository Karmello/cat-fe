export default (showQuestionModal: boolean) => {
  if (showQuestionModal) {
    document.getElementById('question-modal')?.scrollTo(0, 0)
  } else {
    window.scrollTo(0, 0)
  }
}
