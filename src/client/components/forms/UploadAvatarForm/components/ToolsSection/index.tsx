import React from 'react'
import { Header, Segment, Grid } from 'semantic-ui-react'
import Slider from 'rsuite/lib/Slider'

import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'
import cropperDefaults from './../../defaults'

const ToolsSection = ({ cropper, setCropper, isLoading }) => {
  /* istanbul ignore next */
  const onZoomChange = value => setCropper({ ...cropper, zoom: Number(value) })
  /* istanbul ignore next */
  const onRotationChange = value => setCropper({ ...cropper, rotation: Number(value) })

  const { minZoom, maxZoom } = cropperDefaults

  return (
    <>
      <Grid centered columns={1}>
        <Grid.Column width={16}>
          <Grid.Row>
            <Segment>
              <Header as="h5" content={dict.settingsPage.avatar.sliders.zoom} />
              <div style={{ marginLeft: '5px', marginRight: '5px' }}>
                <Slider
                  value={cropper.zoom}
                  min={minZoom}
                  max={maxZoom}
                  step={0.001}
                  tooltip={false}
                  disabled={isLoading || !cropper.image}
                  onChange={onZoomChange}
                />
              </div>
            </Segment>
          </Grid.Row>
          <MyDivider />
          <Grid.Row>
            <Segment>
              <Header as="h5" content={dict.settingsPage.avatar.sliders.rotation} />
              <div style={{ marginLeft: '5px', marginRight: '5px' }}>
                <Slider
                  value={cropper.rotation}
                  min={0}
                  max={360}
                  step={0.001}
                  tooltip={false}
                  disabled={isLoading || !cropper.image}
                  onChange={onRotationChange}
                />
              </div>
            </Segment>
          </Grid.Row>
        </Grid.Column>
      </Grid>
    </>
  )
}

export default ToolsSection
