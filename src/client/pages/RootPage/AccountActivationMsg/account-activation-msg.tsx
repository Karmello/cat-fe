import { useTranslation } from 'react-i18next'
import { useMakeRequest } from '@karmello/wa-bb'

import {
  MessageBox,
  Button,
  Paragraph,
  Divider,
  FlexContainer,
  useSnackBar,
} from '@karmello/ui-bb'

import { getAccountStatus, getLocalAuthUser, isAccountConfirmed } from 'client/services'
import { useAppContext } from 'client/hooks'
import { ApiUrlPath, X_AUTH_TOKEN } from 'cat-shared/utils'

export const AccountActivationMsg = () => {
  const { t } = useTranslation('cat')

  const { authUser } = useAppContext()
  const { makeRequest, isRequestPending } = useMakeRequest()
  const { displayInfo, displayError } = useSnackBar()

  const accountStatus = getAccountStatus(authUser)
  const { token } = getLocalAuthUser()

  const onClick = async () => {
    const res = await makeRequest({
      url: `/api${ApiUrlPath.GetActivationLink}`,
      headers: { [X_AUTH_TOKEN]: token },
    })

    if (res.ok) {
      const body = await res.json()
      displayInfo(body.info)
    } else {
      const err = await res.json()
      displayError(err.error)
    }
  }

  if (!authUser || isAccountConfirmed(accountStatus)) return null

  return (
    <>
      <MessageBox title={t('rootPage.activationBox.header')}>
        <Paragraph size="s">{t('rootPage.activationBox.description')}</Paragraph>
        <Divider hidden size="xs" />
        <FlexContainer style={{ justifyContent: 'center' }}>
          <Button size="s" color="info" loading={isRequestPending} onClick={onClick}>
            {t('rootPage.activationBox.buttons.send')}
          </Button>
        </FlexContainer>
      </MessageBox>
      <Divider hidden />
    </>
  )
}
