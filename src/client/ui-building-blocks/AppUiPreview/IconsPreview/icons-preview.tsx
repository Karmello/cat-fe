import keys from 'lodash/keys'

import {
  AppIcon,
  AppGridLayout,
  APP_ICONS,
  IconName,
  AppPopup,
  AppSegment,
} from 'client/ui-building-blocks'

const IconsPreview = () => {
  return (
    <>
      <AppSegment headerText="All">
        <AppGridLayout>
          {keys(APP_ICONS).map((iconName: IconName) => (
            <AppPopup key={iconName} text={iconName}>
              <AppIcon name={iconName} size="xlarge" />
            </AppPopup>
          ))}
        </AppGridLayout>
      </AppSegment>
      <AppSegment headerText="Sizes">
        <AppGridLayout>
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
        </AppGridLayout>
      </AppSegment>
    </>
  )
}

export default IconsPreview
