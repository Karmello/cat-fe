import get from 'lodash/get'

export default (errors, path: string) => {
  const content = get(errors, path)
  return content ? { content, pointing: 'below' } : undefined
}
