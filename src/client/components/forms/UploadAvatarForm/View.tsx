import React from 'react'
import { Button, Segment, Grid, Divider } from 'semantic-ui-react'

import { AVATAR_SIZE } from 'utils/index'
import { CropperSection, ToolsSection } from './components/index'
import dict from 'dictionary/index'

const IMAGE_INPUT_ID = 'imageInput'

export default ({
  cropper,
  setCropper,
  setCroppedAreaPixels,
  isLoading,
  onChoose,
  onOpenClick,
  onUploadClick,
  onClearClick,
  onResetClick,
}) => (
  <>
    <input
      id={IMAGE_INPUT_ID}
      type="file"
      accept=".png,.jpg,.jpeg"
      style={{ display: 'none' }}
      onChange={onChoose}
    />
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
            <CropperSection
              cropper={cropper}
              setCropper={setCropper}
              setCroppedAreaPixels={setCroppedAreaPixels}
            />
          </div>
        </Segment>
        <Divider hidden />
        <Grid centered>
          <Grid.Row>
            <Button.Group>
              <Button
                basic
                color="blue"
                disabled={isLoading || !cropper.image}
                onClick={onResetClick}
              >
                {dict.settingsPage.buttons.reset}
              </Button>
              <Button
                basic
                color="blue"
                onClick={onClearClick}
                disabled={!cropper.image || isLoading}
              >
                {dict.settingsPage.buttons.clear}
              </Button>
              <Button color="blue" onClick={onUploadClick} disabled={!cropper.image || isLoading}>
                {dict.settingsPage.buttons.upload}
              </Button>
            </Button.Group>
          </Grid.Row>
        </Grid>
      </Grid.Column>
      <Grid.Column width={5}>
        <ToolsSection cropper={cropper} setCropper={setCropper} isLoading={isLoading} />
      </Grid.Column>
    </Grid>
  </>
)
