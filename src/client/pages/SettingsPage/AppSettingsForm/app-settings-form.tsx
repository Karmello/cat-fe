/* eslint-disable @typescript-eslint/no-extra-semi */
import { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Form, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { DEFAULT_THEME } from 'client/utils'
import { useLocalStorage } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './app-settings-form.module.scss'

type Theme = 'light' | 'dark'
type FormValues = { theme: Theme }

const AppSettingsForm = () => {
  const { t } = useTranslation()
  const { getItem, setItem } = useLocalStorage()

  const defaultTheme = (getItem('THEME') || DEFAULT_THEME) as Theme

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {
      theme: defaultTheme,
    },
  })

  const onResetClick = () => {
    reset()
  }

  const options = useMemo(() => {
    return [
      {
        text: t('settingsPage.appSettings.fields.theme.options.light'),
        value: 'light',
      },
      {
        text: t('settingsPage.appSettings.fields.theme.options.dark'),
        value: 'dark',
      },
    ]
  }, [t])

  return (
    <div className={styles.container}>
      <Form
        onSubmit={handleSubmit(({ theme }: FormValues) => {
          reset({
            theme,
          })
          setItem('THEME', theme)
          const html = document.querySelector('html')
          html.dataset.theme = theme
        })}
      >
        <Controller
          control={control}
          name="theme"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('settingsPage.appSettings.fields.theme.label')}
                value={value}
                options={options}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as HTMLInputElement).value = String(data.value)
                    onChange(e)
                  }
                }}
                selection
              />
            )
          }}
        />
        <Divider section hidden />
        <div className={globalStyles.centered}>
          <Button className={globalStyles.primaryBtn} type="submit" disabled={!isDirty}>
            {t('common.buttons.save')}
          </Button>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.reset')}
            onClick={onResetClick}
            disabled={!isDirty}
          />
        </div>
      </Form>
    </div>
  )
}

export default AppSettingsForm
