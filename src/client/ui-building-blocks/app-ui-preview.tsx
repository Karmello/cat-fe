import keys from 'lodash/keys'

import {
  AppDivider,
  AppHeader,
  AppParagraph,
  AppSegment,
  AppIcon,
  AppGridLayout,
  APP_ICONS,
  IconName,
  AppPopup,
  ICON_SIZE,
  Size,
  AppButton,
  AppButtonGroup,
  AppChip,
} from 'client/ui-building-blocks'

const AppUiPreview = () => {
  return (
    <>
      <AppDivider size="large" />
      <AppSegment centered size="extra_large">
        <AppHeader
          text="UI Building Blocks"
          size="extra_large"
          dividing
          marginBottom
          iconName="settings"
        />
        <AppParagraph
          text="UI wrapper components around Semantic UI React to create a bridge between application components and external UI framework and thus keep all UI logic in a separated place."
          marginBottom="large"
        />

        <AppHeader text="Button variants" size="large" dividing marginBottom />
        <AppButtonGroup centered>
          <AppButton text="Primary" variant="primary" />
          <AppButton text="Secondary" variant="secondary" />
          <AppButton text="Tertiary" variant="tertiary" />
          <AppButton text="Warning" variant="warning" />
          <AppButton text="Dark" variant="dark" />
        </AppButtonGroup>
        <AppDivider size="large" />

        <AppHeader text="Button sizes" size="large" dividing marginBottom />
        <AppButtonGroup centered>
          <AppButton text="Small" size="small" />
          <AppButton text="Medium" size="medium" />
          <AppButton text="Large" size="large" />
        </AppButtonGroup>
        <AppDivider size="large" />

        <AppHeader text="Chip sizes" size="large" dividing marginBottom />
        <AppButtonGroup centered>
          <AppChip size="small" text="Small" />
          <AppChip size="medium" text="Medium" />
          <AppChip size="large" text="Large" />
        </AppButtonGroup>
        <AppDivider size="large" />

        <AppHeader text="Icons" size="large" dividing marginBottom />
        <AppGridLayout>
          {keys(APP_ICONS).map((iconName: IconName) => (
            <AppPopup key={iconName} text={iconName}>
              <AppIcon name={iconName} size="extra_large" />
            </AppPopup>
          ))}
        </AppGridLayout>
        <AppDivider size="large" />

        <AppHeader text="Icon size" size="large" dividing marginBottom />
        <AppGridLayout>
          {keys(ICON_SIZE)
            .reverse()
            .map((size: Size) => (
              <AppPopup key={size} text={size}>
                <AppIcon name="cube" size={size} />
              </AppPopup>
            ))}
        </AppGridLayout>
        <AppDivider size="large" />

        <AppHeader text="Header" size="large" dividing marginBottom />
        <AppHeader
          text="Extra small"
          size="extra_small"
          marginBottom="extra_small"
          centered
        />
        <AppHeader text="Small" size="small" marginBottom="extra_small" centered />
        <AppHeader text="Medium" size="medium" marginBottom="extra_small" centered />
        <AppHeader text="Large" size="large" marginBottom="extra_small" centered />
        <AppHeader
          text="Extra large"
          size="extra_large"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Double extra large"
          size="double_extra_large"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Triple extra large"
          size="triple_extra_large"
          marginBottom="large"
          centered
        />

        <AppHeader text="Header with icon" size="large" dividing marginBottom />
        <AppHeader
          text="Extra small"
          size="extra_small"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Small"
          size="small"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Medium"
          size="medium"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Large"
          size="large"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Extra large"
          size="extra_large"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Double extra large"
          size="double_extra_large"
          iconName="checked"
          marginBottom="extra_small"
          centered
        />
        <AppHeader
          text="Triple extra large"
          size="triple_extra_large"
          iconName="checked"
          marginBottom="large"
          centered
        />

        <AppHeader text="Paragraph" size="large" dividing marginBottom />
        <AppParagraph
          text="Extra small"
          size="extra_small"
          marginBottom="extra_small"
          centered
        />
        <AppParagraph text="Small" size="small" marginBottom="extra_small" centered />
        <AppParagraph text="Medium" size="medium" marginBottom="extra_small" centered />
        <AppParagraph text="Large" size="large" marginBottom="extra_small" centered />
        <AppParagraph
          text="Extra large"
          size="extra_large"
          marginBottom="extra_small"
          centered
        />
        <AppParagraph
          text="Double extra large"
          size="double_extra_large"
          marginBottom="extra_small"
          centered
        />
        <AppParagraph text="Triple extra large" size="triple_extra_large" centered />
      </AppSegment>
      <AppDivider size="double_extra_large" />
    </>
  )
}

export default AppUiPreview
