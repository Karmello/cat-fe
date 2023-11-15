import keys from 'lodash/keys'

import {
  AppIcon,
  APP_ICONS,
  IconName,
  AppPopup,
  AppSegment,
  AppGroup,
} from 'client/ui-building-blocks'

const IconsPreview = () => {
  return (
    <>
      <AppSegment headerProps={{ text: 'All', marginBottom: 'small' }}>
        <AppGroup gapSize="medium">
          {keys(APP_ICONS).map((iconName: IconName) => (
            <AppPopup key={iconName} text={iconName}>
              <AppIcon name={iconName} size="xlarge" />
            </AppPopup>
          ))}
        </AppGroup>
      </AppSegment>
      <AppSegment headerProps={{ text: 'Size', marginBottom: 'small' }}>
        <AppGroup gapSize="medium">
          <AppPopup text="small">
            <AppIcon name="cube" size="small" />
          </AppPopup>
          <AppPopup text="medium">
            <AppIcon name="cube" size="medium" />
          </AppPopup>
          <AppPopup text="large">
            <AppIcon name="cube" size="large" />
          </AppPopup>
          <AppPopup text="xlarge">
            <AppIcon name="cube" size="xlarge" />
          </AppPopup>
        </AppGroup>
      </AppSegment>
    </>
  )
}

export default IconsPreview
