import get from 'lodash/get'

export default (errors, path: string, pointing: string = 'below') => {
  const content = get(errors, path)
  return content ? { content, pointing } : undefined
}
