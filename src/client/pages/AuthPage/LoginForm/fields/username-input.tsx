import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'

import { USERNAME_MAX_LENGTH } from 'atw-shared/utils'
import { AppFormInput } from 'client/ui-building-blocks'

type Props = {
  isLoading: boolean
}

const UsernameInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  return (
    <AppFormInput
      register={register('username', {
        required: t('common.validation.required'),
      })}
      label={t('common.username.label')}
      placeholder={errors.username?.message as string}
      maxLength={USERNAME_MAX_LENGTH}
      autoComplete="off"
      spellCheck={false}
      disabled={isLoading}
      error={String(errors?.username?.message || '')}
    />
  )
}

export default UsernameInput
