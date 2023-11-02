import { AppParagraph, AppSegment } from 'client/ui-building-blocks'
import { Theme } from 'client/utils'

type Props = {
  theme: Theme
}

const ParagraphPreview = ({ theme }: Props) => {
  return (
    <>
      <AppSegment headerText="Size" headerMarginBottom="small">
        <AppParagraph
          text="Small paragraph"
          size="small"
          marginBottom="xsmall"
          centered
        />
        <AppParagraph
          text="Medium paragraph"
          size="medium"
          marginBottom="xsmall"
          centered
        />
        <AppParagraph
          text="Large paragraph"
          size="large"
          marginBottom="xsmall"
          centered
        />
        <AppParagraph text="Extra large paragraph" size="xlarge" centered />
      </AppSegment>
      <AppSegment headerText="Loading" headerMarginBottom="small">
        <AppParagraph
          text="Paragraph text"
          size="small"
          loading
          marginBottom="xsmall"
          theme={theme}
        />
        <AppParagraph
          text="Paragraph text"
          size="medium"
          loading
          marginBottom="xsmall"
          theme={theme}
        />
        <AppParagraph
          text="Paragraph text"
          size="large"
          loading
          marginBottom="xsmall"
          theme={theme}
        />
        <AppParagraph
          text="Paragraph text"
          size="xlarge"
          loading
          marginBottom="xsmall"
          theme={theme}
        />
      </AppSegment>
    </>
  )
}

export default ParagraphPreview
