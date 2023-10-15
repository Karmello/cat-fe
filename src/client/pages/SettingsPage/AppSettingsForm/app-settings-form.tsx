/* eslint-disable @typescript-eslint/no-extra-semi */
import { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Form, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { Lang } from 'atw-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME } from 'client/utils'
import { setLocalUserConfig, getLocalUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'
import { AppButton } from 'client/ui-building-blocks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Theme = 'light' | 'dark'
type FormValues = { theme: Theme; lang: Lang }

const AppSettingsForm = () => {
  const { t, i18n } = useTranslation()
  const { authUser } = useAppContext()

  const localUserConfig = getLocalUserConfig(authUser._id.toString())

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
    <Form
      onSubmit={handleSubmit(({ theme, lang }: FormValues) => {
        reset({
          theme,
          lang,
        })
        setLocalUserConfig(authUser._id.toString(), lang)
        i18n.changeLanguage(lang)
        setLocalUserConfig(authUser._id.toString(), undefined, theme)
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
        <AppButton
          variant="primary"
          text={t('common.buttons.save')}
          type="submit"
          disabled={!isDirty}
        />
        <AppButton
          variant="secondary"
          text={t('common.buttons.reset')}
          disabled={!isDirty}
          onClick={onResetClick}
        />
      </div>
    </Form>
  )
}

export default AppSettingsForm
