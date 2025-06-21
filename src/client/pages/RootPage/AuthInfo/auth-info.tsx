import { useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Button, Divider, FlexContainer, Paragraph } from '@karmello/ui-bb'
import { useAppContext, usePage, usePageStateContext } from 'client/hooks'
import { FormName } from 'client/utils'

export const AuthInfo = () => {
  const { t } = useTranslation('cat')
  const { pathname } = useLocation()

  const { authUser } = useAppContext()
  const { authForm, setAuthForm } = usePageStateContext()
  const { navigateTo } = usePage()

  const onRegisterBtnClick = useCallback(() => {
    setAuthForm(FormName.RegistrationForm)
    navigateTo({ path: '/auth' })
  }, [setAuthForm, navigateTo])

  return (
    <div style={{ minHeight: '70px' }}>
      {!authUser && (pathname !== '/auth' || authForm !== FormName.RegistrationForm) ? (
        <>
          <FlexContainer style={{ justifyContent: 'center' }}>
            <Button color="background" size="s" onClick={onRegisterBtnClick}>
              {t('rootPage.topBar.dontHaveAnAccount')}
            </Button>
          </FlexContainer>
        </>
      ) : null}
      {authUser ? (
        <>
          <Paragraph size="s" style={{ textAlign: 'center' }}>
            {t('rootPage.topBar.loggedInAs') + ' ' + authUser.username}
          </Paragraph>
        </>
      ) : null}
      <Divider size="m" />
    </div>
  )
}
