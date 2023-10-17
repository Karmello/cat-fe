import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { AppFormInput } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const CurrentPasswordInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  return (
    <AppFormInput
      register={register('currentPassword', {
        required: t('common.validation.required'),
      })}
      label={t('common.password.currentPassword')}
      type="password"
      maxLength={PASSWORD_MAX_LENGTH}
      autoComplete="current-password"
      spellCheck={false}
      disabled={isLoading}
      error={String(errors?.currentPassword?.message || '')}
      errorTooltip
    />
  )
}

export default CurrentPasswordInput
