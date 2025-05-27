import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'

import { AppMessageBox } from 'client/ui-building-blocks'

import { useModalDialogContext } from 'client/hooks'

import DeleteAccountModal from './DeleteAccountModal/delete-account-modal'
import { Section } from '@karmello/ui-bb'

const DeactivateAccounForm = () => {
  const { t } = useTranslation('cat')

  const queryClient = useQueryClient()

  const { toggleDeleteAccountModal } = useModalDialogContext()

  const {
    control,
    handleSubmit,
    formState: { isDirty, errors },
    reset,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      deactivate: [],
    },
  })

  const onSubmit = handleSubmit(() => {
    toggleDeleteAccountModal(true)
  })

  const onClose = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      toggleDeleteAccountModal(false)
      reset()
    }
  }

  return (
    <>
      <DeleteAccountModal onClose={onClose} />
      <Section title="abc">
        <AppMessageBox paragraphs={[t('settingsPage.deactivation.info')]} />
      </Section>
    </>
  )
}

export default DeactivateAccounForm
