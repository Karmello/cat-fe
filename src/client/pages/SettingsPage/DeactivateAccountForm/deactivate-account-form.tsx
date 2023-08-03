import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { Button, Divider, Form, Checkbox, Message } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './deactivate-account-form.module.scss'

const DeactivateAccounForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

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
    <div className={styles.deactivateAccountForm}>
      <Message
        content={t('settingsPage.deactivation.info')}
        className={globalStyles.message}
      />
      <Divider section hidden />
      <div className={styles.formContainer}>
        <Form
          onSubmit={handleSubmit(() => {
            reset()
            dispatch(toggleModal(ModalName.DeleteAccountModal, true))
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
      </div>
    </div>
  )
}

export default DeactivateAccounForm
