import createStore from 'client/store'
import getTemplateString from './getTemplateString'

export default (req, res) => {
  const store = createStore({
    configuration: {
      serverSideRendered: true,
    },
  })

  getTemplateString(store).then(
    str => res.send(str),
    err => res.status(404).end(JSON.stringify(err))
  )
}
