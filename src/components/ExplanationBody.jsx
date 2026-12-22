import { splitSourceText } from '../utils/explanationFormat'

function ExplanationBody({ text }) {
  const { body, source } = splitSourceText(text)

  return (
    <>
      {body ? <p>{body}</p> : null}
      {source ? <p className="explanation-source">{source}</p> : null}
    </>
  )
}

export default ExplanationBody
