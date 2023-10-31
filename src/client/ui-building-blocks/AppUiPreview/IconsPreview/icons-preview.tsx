import keys from 'lodash/keys'

import {
  AppDivider,
  AppHeader,
  AppIcon,
  AppGridLayout,
  APP_ICONS,
  IconName,
  AppPopup,
  ICON_SIZE,
  Size,
} from 'client/ui-building-blocks'

const IconsPreview = () => {
  return (
    <>
      <AppHeader text="All" size="S4" dividing marginBottom />
      <AppGridLayout>
        {keys(APP_ICONS).map((iconName: IconName) => (
          <AppPopup key={iconName} text={iconName}>
            <AppIcon name={iconName} size="S5" />
          </AppPopup>
        ))}
      </AppGridLayout>
      <AppDivider size="S4" />

      <AppHeader text="Sizes" size="S4" dividing marginBottom />
      <AppGridLayout>
        {keys(ICON_SIZE)
          .reverse()
          .map((size: Size) => (
            <AppPopup key={size} text={size}>
              <AppIcon name="cube" size={size} />
            </AppPopup>
          ))}
      </AppGridLayout>
    </>
  )
}

export default IconsPreview
