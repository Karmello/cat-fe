import { useTranslation } from 'react-i18next'
import { useMakeRequest } from '@karmello/wa-bb'

import {
  Button,
  FlexContainer,
  ModalDialog,
  Paragraph,
  useSnackBar,
} from '@karmello/ui-bb'

import { ApiUrlPath, X_AUTH_TOKEN } from 'cat-shared/utils'
import { getLocalAuthUser } from 'client/services'
import { useModalDialogContext } from 'client/hooks'

type Props = {
  onClose: () => void
}

export const AccountDeactivateModal = ({ onClose }: Props) => {
  const { t } = useTranslation('cat')

  const { showDeleteAccountModal } = useModalDialogContext()

  const { makeRequest, isRequestPending } = useMakeRequest()
  const { displayInfo, displayError } = useSnackBar()

  const onProceedClick = async e => {
    const { token } = getLocalAuthUser()

    const res = await makeRequest({
      url: `/api${ApiUrlPath.GetDeactivationLink}`,
      headers: { [X_AUTH_TOKEN]: token },
    })

    const body = await res.json()

    onClose()

    if (res.ok) {
      displayInfo(body.info)
    } else {
      displayError(body.error)
    }
  }

  return (
    <ModalDialog
      open={showDeleteAccountModal}
      freeze={isRequestPending}
      close={onClose}
      title={t('app.modals.deleteAccount.header')}
      iconName="warning sign"
      iconProps={{ color: 'error' }}
      width="500px"
      Footer={({ close }) => (
        <FlexContainer>
          <Button
            size="s"
            color="error"
            loading={isRequestPending}
            onClick={onProceedClick}
          >
            {t('common.buttons.proceed')}
          </Button>
          <Button size="s" simple disabled={isRequestPending} onClick={onClose}>
            {t('common.buttons.cancel')}
          </Button>
        </FlexContainer>
      )}
    >
      <Paragraph size="s">{t('app.modals.deleteAccount.content')}</Paragraph>
    </ModalDialog>
  )
}
