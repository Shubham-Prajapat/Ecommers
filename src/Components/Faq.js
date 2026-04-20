import React, { useState } from 'react';
import arrow from '../assest/Vector.png'
const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is your service?",
      answer: "We provide web development and design solutions."
    },
    {
      question: "How can I contact you?",
      answer: "You can contact us via email or phone."
    },
    {
      question: "What are your pricing plans?",
      answer: "We offer flexible pricing based on your needs."
    }
  ];

  return (
    <div className='faq-section section-padding'>
      <div className='container'>
        <h1 className='heading'>FAQ</h1>
<div className='faq-container'>
        {faqData.map((item, index) => (
          <div className='faq-box' key={index}>
            
            <div 
              className='faq-title'
              onClick={() => toggleFaq(index)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer"
              }}
            >
              {item.question}

              <span
              className=''
                style={{
                  transition: "transform 0.3s",
                  transform: activeIndex === index ? "rotate(0deg)" : "rotate(180deg)"
                }}
              >              
                <img src= {arrow} alt='arrow_icon' className='icon' />
              </span>
            </div>

            {activeIndex === index && (
              <div className='faq-content'>
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Faq;