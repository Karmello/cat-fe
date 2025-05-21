import { useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Button, Divider, FlexContainer, Paragraph } from 'ui-bb-client'
import { useAppContext, usePage, usePageStateContext } from 'client/hooks'
import { FormName } from 'client/utils'

const AuthInfo = () => {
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
    <div style={{ height: '100px', border: '1px solid transparent' }}>
      {!authUser && (pathname !== '/auth' || authForm !== FormName.RegistrationForm) ? (
        <>
          <Divider size="xs" hidden />
          <FlexContainer style={{ justifyContent: 'center' }}>
            <Button color="transparent" onClick={onRegisterBtnClick}>
              {t('rootPage.topBar.dontHaveAnAccount')}
            </Button>
          </FlexContainer>
          <Divider size="s" hidden />
        </>
      ) : null}
      {authUser ? (
        <>
          <Divider size="xs" hidden />
          <Paragraph size="s" style={{ textAlign: 'center' }}>
            {t('rootPage.topBar.loggedInAs') + ' ' + authUser.username}
          </Paragraph>
        </>
      ) : null}
    </div>
  )
}

export default AuthInfo
