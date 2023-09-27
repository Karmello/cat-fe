/* eslint-disable @typescript-eslint/no-extra-semi */
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { Sex } from 'atw-shared/utils'

type Props = {
  form: UseFormReturn<UpdateUserDetailsFormValues>
  isLoading: boolean
}

const SexCheckbox = ({ form, isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    control,
    formState: { errors },
  } = form

  return (
    <Controller
      control={control}
      name="sex"
      rules={{
        required: t('common.validation.required'),
      }}
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <Form.Field
              label={t('settingsPage.userDetails.fields.sex')}
              style={{ margin: 0 }}
              disabled={isLoading}
              error={
                errors.sex ? { content: errors.sex.message, pointing: 'below' } : null
              }
            />
            <Form.Group inline>
              <Form.Checkbox
                name="sex"
                label={t('common.sex.female')}
                value={Sex.Female}
                checked={value === Sex.Female}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as HTMLInputElement).value = data.value as Sex
                    onChange(e)
                  }
                }}
                radio
                disabled={isLoading}
              />
              <Form.Checkbox
                name="sex"
                label={t('common.sex.male')}
                value={Sex.Male}
                checked={value === Sex.Male}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as HTMLInputElement).value = data.value as Sex
                    onChange(e)
                  }
                }}
                radio
                disabled={isLoading}
              />
            </Form.Group>
          </>
        )
      }}
    />
  )
}

export default SexCheckbox
