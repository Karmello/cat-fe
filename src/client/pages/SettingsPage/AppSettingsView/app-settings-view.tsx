import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Form,
  FormFields,
  FormField,
  Button,
  FlexContainer,
  THEME,
} from '@karmello/ui-bb'

import { Lang } from 'cat-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME } from 'client/utils'
import { setLocalUserConfig, getLocalUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'

export const AppSettingsView = () => {
  const { t, i18n } = useTranslation('cat')
  const { authUser, setTheme } = useAppContext()

  const localUserConfig = getLocalUserConfig(authUser._id.toString())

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
      config={{
        defaultValues: {
          theme: (localUserConfig?.theme || DEFAULT_THEME) as THEME,
          lang: localUserConfig?.lang || DEFAULT_LANG,
        },
      }}
      handleSubmit={formContext => {
        return new Promise<void>(resolve => {
          const { reset, getValues } = formContext
          const { theme, lang } = getValues()
          reset({ theme, lang })
          setTheme(theme)
          i18n.changeLanguage(lang)
          setLocalUserConfig(authUser._id.toString(), lang, theme)
          resolve()
        })
      }}
      style={{ maxWidth: '250px', margin: '0 auto' }}
    >
      {({
        formContext: {
          reset,
          formState: { isDirty },
        },
      }) => {
        const onResetClick = () => {
          reset()
        }

        return (
          <>
            <FormFields>
              <FormField
                name="lang"
                componentName="Select"
                componentProps={{
                  options: langOptions,
                  width: '100%',
                }}
                label={t('settingsPage.appSettings.fields.lang.label')}
                disabled
              />
              <FormField
                name="theme"
                componentName="Select"
                componentProps={{
                  options: themeOptions,
                  width: '100%',
                }}
                label={t('settingsPage.appSettings.fields.theme.label')}
              />
            </FormFields>
            <FlexContainer verticalOnMobile>
              <Button color="info" type="submit" disabled={!isDirty}>
                {t('common.buttons.save')}
              </Button>
              <Button simple disabled={!isDirty} onClick={onResetClick}>
                {t('common.buttons.reset')}
              </Button>
            </FlexContainer>
          </>
        )
      }}
    </Form>
  )
}
