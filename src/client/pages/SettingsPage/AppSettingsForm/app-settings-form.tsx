import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { Form, FormFields, FormField, Button, FlexContainer } from '@karmello/ui-bb'
import { Lang } from 'cat-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME, Theme } from 'client/utils'
import { setLocalUserConfig, getLocalUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'

const AppSettingsForm = () => {
  const { t, i18n } = useTranslation('cat')
  const { authUser } = useAppContext()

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

  const handleSubmit = form => {
    const { reset, getValues } = form

    const { theme, lang } = getValues()

    reset({
      theme,
      lang,
    })
    const html = document.querySelector('html')
    html.dataset.theme = theme
    i18n.changeLanguage(lang)
    setLocalUserConfig(authUser._id.toString(), lang, theme)
  }

  return (
    <Form
      config={{
        defaultValues: {
          theme: (localUserConfig?.theme || DEFAULT_THEME) as Theme,
          lang: localUserConfig?.lang || DEFAULT_LANG,
        },
      }}
      handleSubmit={handleSubmit}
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
                label={t('settingsPage.appSettings.fields.lang.label')}
                selectProps={{
                  options: langOptions,
                  width: '100%',
                }}
                disabled
              />
              <FormField
                name="theme"
                label={t('settingsPage.appSettings.fields.theme.label')}
                selectProps={{
                  options: themeOptions,
                  width: '100%',
                }}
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

export default AppSettingsForm
