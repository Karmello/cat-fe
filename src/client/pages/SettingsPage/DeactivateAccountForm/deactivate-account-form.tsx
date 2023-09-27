import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'

import {
  Button,
  Divider,
  Form,
  Checkbox,
  Message,
  Segment,
} from 'client/semantic-imports'

import { useModalDialogContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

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
      confirmed: false,
    },
  })

  return (
    <>
      <Message
        content={t('settingsPage.deactivation.info')}
        className={globalStyles.message}
      />
      <Divider section hidden />
      <Segment basic>
        <Form
          onSubmit={handleSubmit(() => {
            reset()
            toggleDeleteAccountModal(true)
          })}
        >
          <Controller
            control={control}
            name="confirmed"
            rules={{
              required: true,
            }}
            render={({ field: { value, onChange } }) => {
              return (
                <Form.Field>
                  <Checkbox
                    label={t('settingsPage.deactivation.label')}
                    checked={value}
                    onChange={(e, data) => {
                      onChange({ target: { value: data.checked } })
                    }}
                  />
                </Form.Field>
              )
            }}
          />
          <Divider section />
          <div className={globalStyles.centered}>
            <Button
              className={globalStyles.warningBtn}
              type="submit"
              content={t('common.buttons.deactivate')}
              disabled={!isDirty || Boolean(errors?.confirmed)}
            />
          </div>
        </Form>
      </Segment>
    </>
  )
}

export default DeactivateAccounForm
