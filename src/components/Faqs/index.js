import FaqItem from '../FaqItem'

import './index.css'

const Faqs = props => {
  const {faqsList} = props

  return (
    <div className="bg-container">
      <div className="card-container">
        <h1 className="heading">FAQs</h1>
        {faqsList.map(eachFaq => (
          <FaqItem faqDetails={eachFaq} key={eachFaq.id} />
        ))}
      </div>
    </div>
  )
}

export default Faqs
