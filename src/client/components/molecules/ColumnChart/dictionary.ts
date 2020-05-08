export default {
  getTotalVotesText: (total: number) => `vote${total > 1 ? 's' : ''} in total`,
  getAnswerLabel: (i: number) => `A${i + 1}`,
}
