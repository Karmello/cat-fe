import {
  AppDivider,
  AppHeader,
  AppParagraph,
  AppSegment,
  AppIcon,
  AppGridLayout,
} from 'client/ui-building-blocks'

const AppUiPreview = () => {
  return (
    <AppSegment centered size="extra_large">
      <AppDivider size="large" />

      <AppHeader
        text="UI Building Blocks"
        size="extra_large"
        dividing
        marginBottom
        iconName="settings"
      />
      <AppParagraph
        text="UI wrapper components around Semantic UI React to create a bridge between application components and external UI framework"
        marginBottom="large"
      />
      <AppHeader text="Header" size="large" dividing marginBottom />

      <AppHeader text="Extra small" size="extra_small" marginBottom="extra_small" />
      <AppHeader text="Small" size="small" marginBottom="extra_small" />
      <AppHeader text="Medium" size="medium" marginBottom="extra_small" />
      <AppHeader text="Large" size="large" marginBottom="extra_small" />
      <AppHeader text="Extra large" size="extra_large" marginBottom="extra_small" />
      <AppHeader
        text="Double extra large"
        size="double_extra_large"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Triple extra large"
        size="triple_extra_large"
        marginBottom="large"
      />

      <AppHeader text="Header with icon" size="large" dividing marginBottom />

      <AppHeader
        text="Extra small"
        size="extra_small"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Small"
        size="small"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Medium"
        size="medium"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Large"
        size="large"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Extra large"
        size="extra_large"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Double extra large"
        size="double_extra_large"
        iconName="checked"
        marginBottom="extra_small"
      />
      <AppHeader
        text="Triple extra large"
        size="triple_extra_large"
        iconName="checked"
        marginBottom="large"
      />

      <AppHeader text="Paragraph" size="large" dividing marginBottom />

      <AppParagraph text="Extra small" size="extra_small" marginBottom="extra_small" />
      <AppParagraph text="Small" size="small" marginBottom="extra_small" />
      <AppParagraph text="Medium" size="medium" marginBottom="extra_small" />
      <AppParagraph text="Large" size="large" marginBottom="extra_small" />
      <AppParagraph text="Extra large" size="extra_large" marginBottom="extra_small" />
      <AppParagraph
        text="Double extra large"
        size="double_extra_large"
        marginBottom="extra_small"
      />
      <AppParagraph
        text="Triple extra large"
        size="triple_extra_large"
        marginBottom="large"
      />

      <AppHeader text="Icons" size="large" dividing marginBottom />

      <AppGridLayout>
        <AppIcon size="extra_large" name="avatar" />
        <AppIcon size="extra_large" name="bug" />
        <AppIcon size="extra_large" name="checked" />
        <AppIcon size="extra_large" name="close" />
        <AppIcon size="extra_large" name="collapse" />
        <AppIcon size="extra_large" name="cube" />
        <AppIcon size="extra_large" name="deactivation" />
        <AppIcon size="extra_large" name="displayPassword" />
        <AppIcon size="extra_large" name="follow" />
        <AppIcon size="extra_large" name="forward" />
        <AppIcon size="extra_large" name="fullAccount" />
        <AppIcon size="extra_large" name="hidePassword" />
        <AppIcon size="extra_large" name="idea" />
        <AppIcon size="extra_large" name="login" />
        <AppIcon size="extra_large" name="next" />
        <AppIcon size="extra_large" name="password" />
        <AppIcon size="extra_large" name="payment" />
        <AppIcon size="extra_large" name="prev" />
        <AppIcon size="extra_large" name="recover" />
        <AppIcon size="extra_large" name="register" />
        <AppIcon size="extra_large" name="scrollTop" />
        <AppIcon size="extra_large" name="search" />
        <AppIcon size="extra_large" name="security" />
        <AppIcon size="extra_large" name="settings" />
        <AppIcon size="extra_large" name="share" />
        <AppIcon size="extra_large" name="terminated" />
        <AppIcon size="extra_large" name="unfollow" />
        <AppIcon size="extra_large" name="user" />
        <AppIcon size="extra_large" name="waiting" />
        <AppIcon size="extra_large" name="write" />
      </AppGridLayout>

      <AppDivider size="large" />
      <AppHeader text="Icon size" size="large" dividing marginBottom />

      <AppGridLayout>
        <AppIcon name="fullAccount" size="triple_extra_large" />
        <AppIcon name="fullAccount" size="double_extra_large" />
        <AppIcon name="fullAccount" size="extra_large" />
        <AppIcon name="fullAccount" size="large" />
        <AppIcon name="fullAccount" size="medium" />
        <AppIcon name="fullAccount" size="small" />
        <AppIcon name="fullAccount" size="extra_small" />
      </AppGridLayout>

      <AppDivider size="double_extra_large" />
    </AppSegment>
  )
}

export default AppUiPreview
