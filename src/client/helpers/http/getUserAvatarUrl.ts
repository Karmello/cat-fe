import { geStore } from 'client/store'

export default (userId: string) => {
  //
  const store = geStore()

  if (userId && store) {
    const state = store.getState()
    return `${state.environment.AWS_BUCKET_URL}/${userId}/avatar.png`
  }

  return ''
}
