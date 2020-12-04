export default (req, res) =>
  res.status(200).send({
    status: 'OK',
    branch: process.env.CI_COMMIT_REF_NAME,
    commit: process.env.CI_COMMIT_SHA,
  })
