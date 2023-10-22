import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'

import {
  AppButton,
  AppDivider,
  AppFormCheckBox,
  AppMessageBox,
  AppSegment,
} from 'client/ui-building-blocks'

import { Form } from 'client/semantic-imports'
import { useModalDialogContext } from 'client/hooks'

const DeactivateAccounForm = () => {
  const { t } = useTranslation()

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
    reset()
    toggleDeleteAccountModal(true)
  })

  return (
    <AppSegment centered size="medium">
      <AppMessageBox paragraphs={[t('settingsPage.deactivation.info')]} size="small" />
      <AppDivider size="large" />
      <AppSegment size="small" centered>
        <Form onSubmit={onSubmit}>
          <Controller
            control={control}
            name="deactivate"
            rules={{
              required: true,
            }}
            render={({ field: { value: deactivate, onChange } }) => {
              return (
                <AppFormCheckBox
                  currentValues={deactivate}
                  options={[{ value: 0, label: t('settingsPage.deactivation.label') }]}
                  onChange={onChange}
                />
              )
            }}
          />
          <AppDivider size="large" />
          <AppButton
            variant="warning"
            type="submit"
            text={t('common.buttons.deactivate')}
            disabled={!isDirty || Boolean(errors?.deactivate)}
            centered
          />
        </Form>
      </AppSegment>
    </AppSegment>
  )
}

export default DeactivateAccounForm
