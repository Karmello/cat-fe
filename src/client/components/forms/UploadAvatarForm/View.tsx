import React from 'react'
import { Button, Grid, Segment } from 'semantic-ui-react'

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
  onBrowseClick,
  onUploadClick,
}) => (
  <>
    <input
      id={IMAGE_INPUT_ID}
      type="file"
      accept=".png,.jpg,.jpeg"
      style={{ display: 'none' }}
      onChange={onChoose}
    />
    <Grid centered>
      {/* <Grid.Row verticalAlign="top">
        <Message info content={dict.settingsPage.avatar.info} />
      </Grid.Row> */}
      <Grid.Row>
        <ToolsSection cropper={cropper} setCropper={setCropper} isLoading={isLoading} />
      </Grid.Row>
      <Grid.Row>
        <Segment basic loading={isLoading}>
          <div
            style={{
              minHeight: AVATAR_SIZE + 'px',
              visibility: isLoading ? 'hidden' : 'visible',
            }}
          >
            <CropperSection
              cropper={cropper}
              setCropper={setCropper}
              setCroppedAreaPixels={setCroppedAreaPixels}
            />
          </div>
        </Segment>
      </Grid.Row>
      <Grid.Row>
        <Grid.Column>
          <Button
            floated="right"
            color="blue"
            onClick={onUploadClick}
            disabled={!cropper.image || isLoading}
          >
            {dict.settingsPage.buttons.upload}
          </Button>
          <Button floated="right" color="blue" onClick={onBrowseClick} disabled={isLoading} basic>
            {dict.settingsPage.buttons.browse}
          </Button>
        </Grid.Column>
      </Grid.Row>
    </Grid>
  </>
)
