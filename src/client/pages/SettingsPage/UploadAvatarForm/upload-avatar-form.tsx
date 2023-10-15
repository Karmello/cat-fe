import { useEffect, useState, ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Divider } from 'client/semantic-imports'

import { AppMsgType } from 'atw-shared/utils'
import { Size } from 'client/utils'
import { removeBlob, displaySnackBar, getUserAvatarUrl } from 'client/services'
import { UserAvatar } from 'client/components'
import { useUpdateUserAvatar } from 'client/api'
import { useEnvContext } from 'client/hooks'
import { AppButton } from 'client/ui-building-blocks'

import CropperSection from './CropperSection/cropper-section'
import ToolsSection from './ToolsSection/tools-section'
import cropperDefaults from './defaults'
import getCroppedImg from './helpers/getCroppedImg'
import base64ToFile from './helpers/base64ToFile'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './upload-avatar-form.module.scss'

export const IMAGE_INPUT_ID = 'upload-avatar-img-input'

type Props = {
  userId: string
}

let imageInputElem

const UploadAvatarForm = ({ userId }: Props) => {
  const [cropper, setCropper] = useState(cropperDefaults)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isLoading, setLoading] = useState<boolean>(false)

  const { t } = useTranslation()
  const { awsBucketUrl } = useEnvContext()

  const { mutateAsync: updateUserAvatar } = useUpdateUserAvatar()

  useEffect(() => {
    imageInputElem = document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement
  }, [])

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
      const url = getUserAvatarUrl(awsBucketUrl, userId)
      const file = base64ToFile(cropper.image, 'avatar.png')
      const fileUrl = URL.createObjectURL(file)
      getCroppedImg(fileUrl, croppedAreaPixels, cropper.rotation)
        .then(croppedBase64 => {
          updateUserAvatar({ _id: userId, data: croppedBase64 })
            .then(res => {
              removeBlob(url)
              setCropper(cropperDefaults)
              setLoading(false)
              imageInputElem.value = ''
              if (res.msg) {
                displaySnackBar(res.msg)
              }
            })
            .catch(err => {
              handleError(err)
            })
        })
        .catch(err => {
          handleError(err)
        })
    }, 250)
  }

  const handleError = err => {
    setCropper(cropperDefaults)
    setLoading(false)
    imageInputElem.value = ''
    if (err.msg) {
      displaySnackBar(err.msg)
    }
  }

  const disabled = !cropper.image || isLoading

  return (
    <>
      <input
        id={IMAGE_INPUT_ID}
        type="file"
        accept=".png,.jpg,.jpeg"
        style={{ display: 'none' }}
        onChange={onChoose}
      />
      <div className={styles.grid}>
        <div>
          <CropperSection
            cropper={cropper}
            setCropper={setCropper}
            setCroppedAreaPixels={setCroppedAreaPixels}
            isLoading={isLoading}
          />
        </div>
        <div>
          <ToolsSection cropper={cropper} setCropper={setCropper} disabled={disabled} />
          <div className={styles.avatar}>
            {!isLoading && <UserAvatar userId={userId} size={Size.XL} />}
          </div>
        </div>
      </div>
      <Divider section />
      <div className={globalStyles.centered}>
        <AppButton
          variant="primary"
          text={t('settingsPage.buttons.upload')}
          onClick={onUploadClick}
          disabled={disabled}
        />
        <AppButton
          variant="secondary"
          text={t('settingsPage.buttons.reset')}
          disabled={disabled}
          onClick={onResetClick}
        />
        <AppButton
          variant="secondary"
          text={t('settingsPage.buttons.clear')}
          disabled={disabled}
          onClick={onClearClick}
        />
      </div>
    </>
  )
}

export default UploadAvatarForm
