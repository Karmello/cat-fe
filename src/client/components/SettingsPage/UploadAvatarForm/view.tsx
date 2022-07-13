import React from 'react'
import { Area } from 'react-easy-crop/types'
import { Button, Segment, Grid, Divider } from 'semantic-ui-react'

import { AVATAR_SIZE } from 'utils/index'
import dict from 'dictionary/index'
import { CropperSection, ToolsSection } from './components/index'
import { TCropper } from './types'

const IMAGE_INPUT_ID = 'imageInput'

type TProps = {
  cropper: TCropper
  setCropper: (options: TCropper) => void
  setCroppedAreaPixels: (area: Area) => void
  isLoading: boolean
  onChoose: (e: React.ChangeEvent<HTMLInputElement>) => void
  onOpenClick: () => void
  onUploadClick: () => void
  onClearClick: () => void
  onResetClick: () => void
}

const UploadAvatarFormView = ({
  cropper,
  setCropper,
  setCroppedAreaPixels,
  isLoading,
  onChoose,
  onOpenClick,
  onUploadClick,
  onClearClick,
  onResetClick,
}: TProps) => {
  //
  const disabled = !cropper.image || isLoading

  return (
    <>
      <input id={IMAGE_INPUT_ID} type="file" accept=".png,.jpg,.jpeg" style={{ display: 'none' }} onChange={onChoose} />
      <Grid stackable centered columns={2}>
        <Grid.Column width={11}>
          <Segment
            basic
            secondary
            loading={isLoading}
            style={{
              width: AVATAR_SIZE + 'px',
              height: AVATAR_SIZE + 'px',
              margin: '0 auto',
              padding: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: AVATAR_SIZE + 'px',
                height: AVATAR_SIZE + 'px',
                margin: '0 auto',
              }}
            >
              {!cropper.image && (
                <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
                  <Button color="blue" onClick={onOpenClick} disabled={isLoading} basic>
                    {dict.settingsPage.buttons.open}
                  </Button>
                </div>
              )}
              <CropperSection cropper={cropper} setCropper={setCropper} setCroppedAreaPixels={setCroppedAreaPixels} />
            </div>
          </Segment>
        </Grid.Column>
        <Grid.Column width={5}>
          <ToolsSection cropper={cropper} setCropper={setCropper} disabled={disabled} />
        </Grid.Column>
      </Grid>
      <Divider section />
      <Button.Group floated="right">
        <Button basic color="blue" disabled={disabled} onClick={onResetClick}>
          {dict.settingsPage.buttons.reset}
        </Button>
        <Button basic color="blue" onClick={onClearClick} disabled={disabled}>
          {dict.settingsPage.buttons.clear}
        </Button>
        <Button color="blue" onClick={onUploadClick} disabled={disabled}>
          {dict.settingsPage.buttons.upload}
        </Button>
      </Button.Group>
    </>
  )
}

export default UploadAvatarFormView
