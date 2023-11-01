import { AppParagraph, AppSegment } from 'client/ui-building-blocks'

const ParagraphPreview = () => {
  return (
    <>
      <AppSegment headerText="Size" headerMarginBottom="small">
        <AppParagraph text="Small paragraph" size="small" marginBottom="small" centered />
        <AppParagraph
          text="Medium paragraph"
          size="medium"
          marginBottom="small"
          centered
        />
        <AppParagraph text="Large paragraph" size="large" marginBottom="small" centered />
        <AppParagraph
          text="Extra large paragraph"
          size="xlarge"
          marginBottom="small"
          centered
        />
      </AppSegment>
    </>
  )
}

export default ParagraphPreview
