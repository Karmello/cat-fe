import {
  AppDivider,
  AppHeader,
  AppParagraph,
  AppSegment,
} from 'client/ui-building-blocks'

const AppUiPreview = () => {
  return (
    <>
      <AppDivider size="large" />
      <AppSegment centered size="extra_large">
        <AppHeader text="Triple extra large header" size="triple_extra_large" />
        <AppDivider size="extra_small" />
        <AppHeader text="Double extra large header" size="double_extra_large" />
        <AppDivider size="extra_small" />
        <AppHeader text="Extra large header" size="extra_large" />
        <AppDivider size="extra_small" />
        <AppHeader text="Large header" size="large" />
        <AppDivider size="extra_small" />
        <AppHeader text="Medium header" size="medium" />
        <AppDivider size="extra_small" />
        <AppHeader text="Small header" size="small" />
        <AppDivider size="extra_small" />
        <AppHeader text="Extra small header" size="extra_small" />
        <AppDivider size="extra_small" />
        <AppHeader text="Double extra small header" size="double_extra_small" />
        <AppDivider size="large" />
        <AppParagraph text="Triple extra large paragraph" size="triple_extra_large" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Double extra large paragraph" size="double_extra_large" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Extra large paragraph" size="extra_large" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Large paragraph" size="large" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Medium paragraph" size="medium" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Small paragraph" size="small" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Extra small paragraph" size="extra_small" />
        <AppDivider size="extra_small" />
        <AppParagraph text="Double extra small paragraph" size="double_extra_small" />
      </AppSegment>
    </>
  )
}

export default AppUiPreview
