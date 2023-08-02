import { useEffect, useState, ChangeEvent } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Segment, Grid, Divider } from 'semantic-ui-react'
import classNames from 'classnames'

import { AppMsgType } from 'atw-shared/utils'
import { State } from 'client/utils'
import { uploadToBucket } from 'client/aws'
import { useUrlManager, useAvatarBlobs, useSnackBar } from 'client/hooks'
import { UserAvatar } from 'client/components'

import CropperSection from './CropperSection/cropper-section'
import ToolsSection from './ToolsSection/tools-section'
import cropperDefaults from './defaults'
import getCroppedImg from './helpers/getCroppedImg'
import base64ToFile from './helpers/base64ToFile'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './upload-avatar-form.module.scss'

const IMAGE_INPUT_ID = 'imageInput'

type Props = {
  userId: string
}

let imageInputElem

const UploadAvatarForm = ({ userId }: Props) => {
  const [cropper, setCropper] = useState(cropperDefaults)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)

  const { t } = useTranslation()
  const { getUserAvatarUrl } = useUrlManager()
  const { remove } = useAvatarBlobs()
  const { displaySnackBar } = useSnackBar()

  const { AWS_BUCKET_URL, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = useSelector(
    (state: State) => state.environment
  )

  useEffect(() => {
    imageInputElem = document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement
  }, [])

  const onOpenClick = () => imageInputElem.click()

  const onClearClick = () => {
    setCropper(cropperDefaults)
    imageInputElem.value = ''
  }

  const onResetClick = () =>
    setCropper({
      ...cropper,
      zoom: cropperDefaults.zoom,
      rotation: cropperDefaults.rotation,
      image: cropper.image,
    })

  const onChoose = (e: ChangeEvent<HTMLInputElement>) => {
    if (!/(\.jpg|\.jpeg|\.png)$/i.exec(imageInputElem.value)) {
      displaySnackBar({
        type: AppMsgType.Warning,
        text: t('settingsPage.avatar.messages.warning'),
      })
      return
    }
    setLoading(true)
    const fileReader = new FileReader()
    fileReader.onloadend = () => {
      setTimeout(() => {
        setCropper({
          ...cropperDefaults,
          image: fileReader.result as string,
        })
        setLoading(false)
      }, 250)
    }
    const target = e.target as HTMLInputElement
    if (target.files[0]) {
      const file = target.files[0]
      fileReader.readAsDataURL(file)
    }
  }

  const onUploadClick = () => {
    setLoading(true)
    setTimeout(() => {
      const url = getUserAvatarUrl(userId, AWS_BUCKET_URL)
      const file = base64ToFile(cropper.image, 'avatar.png')
      const fileUrl = URL.createObjectURL(file)
      getCroppedImg(fileUrl, croppedAreaPixels, cropper.rotation)
        .then(croppedBase64 => {
          const data = base64ToFile(croppedBase64, 'avatar.png')
          uploadToBucket(url, data, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)
            .then(() => {
              remove(url)
              setCropper(cropperDefaults)
              setLoading(false)
              displaySnackBar({
                type: AppMsgType.Success,
                text: t('settingsPage.avatar.messages.success'),
              })
              imageInputElem.value = ''
            })
            .catch(() => {
              handleError()
            })
        })
        .catch(() => {
          handleError()
        })
    }, 250)
  }

  const handleError = () => {
    setCropper(cropperDefaults)
    setLoading(false)
    displaySnackBar({
      type: AppMsgType.Error,
      text: t('settingsPage.avatar.messages.error'),
    })
    imageInputElem.value = ''
  }

  const disabled = !cropper.image || isLoading

  return (
    <div className={styles.uploadAvatarForm}>
      <input
        id={IMAGE_INPUT_ID}
        type="file"
        accept=".png,.jpg,.jpeg"
        style={{ display: 'none' }}
        onChange={onChoose}
      />
      <Grid stackable centered columns={2}>
        <Grid.Column width={10}>
          <Segment basic loading={isLoading} className={styles.uploadImgContainerOuter}>
            <div className={styles.uploadImgContainerInner}>
              {!cropper.image && (
                <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
                  <Button
                    onClick={onOpenClick}
                    disabled={isLoading}
                    className={globalStyles.secondaryBtn}
                  >
                    {t('settingsPage.buttons.open')}
                  </Button>
                </div>
              )}
              <CropperSection
                cropper={cropper}
                setCropper={setCropper}
                setCroppedAreaPixels={setCroppedAreaPixels}
              />
            </div>
          </Segment>
        </Grid.Column>
        <Grid.Column width={6}>
          <div className={styles.toolsSectionContainer}>
            <ToolsSection cropper={cropper} setCropper={setCropper} disabled={disabled} />
          </div>
          {!isLoading && (
            <div className={classNames(styles.avatarContainer, globalStyles.centered)}>
              <UserAvatar userId={userId} size="M" />
            </div>
          )}
        </Grid.Column>
      </Grid>
      <Divider section hidden />
      <div className={globalStyles.centered}>
        <Button
          className={globalStyles.primaryBtn}
          onClick={onUploadClick}
          disabled={disabled}
        >
          {t('settingsPage.buttons.upload')}
        </Button>
        <Button
          className={globalStyles.secondaryBtn}
          disabled={disabled}
          onClick={onResetClick}
        >
          {t('settingsPage.buttons.reset')}
        </Button>
        <Button
          className={globalStyles.secondaryBtn}
          onClick={onClearClick}
          disabled={disabled}
        >
          {t('settingsPage.buttons.clear')}
        </Button>
      </div>
    </div>
  )
}

export default UploadAvatarForm
