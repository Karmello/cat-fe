import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'

import { Divider, Form, Segment } from 'client/semantic-imports'

import {
  AppButton,
  AppDivider,
  AppFormCheckBox,
  AppMessageBox,
} from 'client/ui-building-blocks'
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
    <>
      <AppMessageBox text={t('settingsPage.deactivation.info')} />
      <Divider section hidden />
      <Segment basic>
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
      </Segment>
    </>
  )
}

export default DeactivateAccounForm
