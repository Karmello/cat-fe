import { ChangeEvent } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { CheckboxProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'
import { Sex } from 'atw-shared/utils'
import { AppParagraph, AppDivider } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const SexCheckbox = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    control,
    formState: { errors },
  } = useFormContext()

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
              label={
                <>
                  <AppParagraph text={t('common.sex.label')} size="small" />
                  <AppDivider size="extra_small" />
                </>
              }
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
                onChange={(e: ChangeEvent<HTMLInputElement>, data: CheckboxProps) => {
                  if (e) {
                    e.target.value = data.value as Sex
                    onChange(e)
                  }
                }}
                radio
                disabled={isLoading}
                style={{ fontSize: '19px' }}
              />
              <Form.Checkbox
                name="sex"
                label={t('common.sex.male')}
                value={Sex.Male}
                checked={value === Sex.Male}
                onChange={(e: ChangeEvent<HTMLInputElement>, data: CheckboxProps) => {
                  if (e) {
                    e.target.value = data.value as Sex
                    onChange(e)
                  }
                }}
                radio
                disabled={isLoading}
                style={{ fontSize: '19px' }}
              />
            </Form.Group>
          </>
        )
      }}
    />
  )
}

export default SexCheckbox
