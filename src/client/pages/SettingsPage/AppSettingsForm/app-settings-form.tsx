/* eslint-disable @typescript-eslint/no-extra-semi */
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { Form, Button, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { DEFAULT_LANG, DEFAULT_THEME, State } from 'client/utils'
import { useLocalStorage } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './app-settings-form.module.scss'
import { Lang } from 'atw-shared/utils'

type Theme = 'light' | 'dark'
type FormValues = { theme: Theme; lang: Lang }

const AppSettingsForm = () => {
  const { t, i18n } = useTranslation()
  const { setLocalUserConfig, getLocalUserConfig } = useLocalStorage()
  const apiUser = useSelector((state: State) => state.api.user)

  const localUserConfig = getLocalUserConfig(apiUser._id.toString())

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {
      theme: (localUserConfig?.theme || DEFAULT_THEME) as Theme,
      lang: localUserConfig?.lang || DEFAULT_LANG,
    },
  })

  const onResetClick = () => {
    reset()
  }

  const themeOptions = useMemo(() => {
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

  const langOptions = useMemo(() => {
    return [
      {
        text: t('settingsPage.appSettings.fields.lang.options.en'),
        value: Lang.EN,
      },
      {
        text: t('settingsPage.appSettings.fields.lang.options.pl'),
        value: Lang.PL,
      },
    ]
  }, [t])

  return (
    <div className={styles.container}>
      <Form
        onSubmit={handleSubmit(({ theme, lang }: FormValues) => {
          reset({
            theme,
            lang,
          })
          setLocalUserConfig(apiUser._id.toString(), lang)
          i18n.changeLanguage(lang)
          setLocalUserConfig(apiUser._id.toString(), undefined, theme)
          const html = document.querySelector('html')
          html.dataset.theme = theme
        })}
      >
        <Controller
          control={control}
          name="lang"
          render={({ field: { value, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('settingsPage.appSettings.fields.lang.label')}
                value={value}
                options={langOptions}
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
        <Divider hidden />
        <Controller
          control={control}
          name="theme"
          render={({ field: { value, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('settingsPage.appSettings.fields.theme.label')}
                value={value}
                options={themeOptions}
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
