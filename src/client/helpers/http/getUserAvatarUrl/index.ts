import { getStore } from 'client/store/index'

export default (userId: string) => {
  //
  const store = getStore()
  if (store) {
    const state = store.getState()
    return `${state.environment.AWS_BUCKET_URL}/${userId}/avatar.png`
  }

  return ''
}
