import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import { AppSnackBarType } from 'client/utils'
import i18n from 'client/dictionary/i18n'

const { t } = i18n

export const getAbortController = (
  timeout: number // in seconds
): {
  signal: AbortSignal
  clear: () => void
} => {
  const { dispatch } = getStore()
  const controller = new AbortController()

  controller.signal.addEventListener('abort', () => {
    dispatch(toggleSnackBar(AppSnackBarType.Error, t('common.errors.requestTimeout')))
  })

  const timeoutId = setTimeout(() => {
    controller.abort()
    clearTimeout(timeoutId)
  }, timeout * 1000)

  return {
    signal: controller.signal,
    clear: () => {
      clearTimeout(timeoutId)
    },
  }
}
