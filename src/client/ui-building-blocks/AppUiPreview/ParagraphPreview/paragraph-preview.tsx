import { AppHeader, AppParagraph } from 'client/ui-building-blocks'

const ParagraphPreview = () => {
  return (
    <>
      <AppHeader text="Default" size="S4" dividing marginBottom />
      <AppParagraph
        text="This is size 1 paragraph"
        size="S1"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 2 paragraph"
        size="S2"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 3 paragraph"
        size="S3"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 4 paragraph"
        size="S4"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 5 paragraph"
        size="S5"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 6 paragraph"
        size="S6"
        marginBottom="S1"
        centered
      />
      <AppParagraph
        text="This is size 7 paragraph"
        size="S7"
        centered
        marginBottom="S4"
      />
    </>
  )
}

export default ParagraphPreview
