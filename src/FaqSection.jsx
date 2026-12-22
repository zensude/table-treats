const questions = [
    {
        question: "How early should I order?",
        answer: "We recommend ordering at least two days before your event.",
    },
    {
        question: "Can I order both savory and sweet treats?",
        answer: "Yes! You can mix any products from the menu in the same cart.",
    },
    {
        question: "Will my cart be saved if I close the page?",
        answer: "Yes, your cart stays saved in your browser until you clear it.",
    },
];

function FaqSection() {
    return (
        <section className="faq-section" id="faq">
            <p className="eyebrow">FAQ</p>
            <h2>Good to know before you order.</h2>

            <div className="faq-list">
                {questions.map((item) => (
                    <details className="faq-item" key={item.question}>
                        <summary>{item.question}</summary>
                        <p>{item.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}

export default FaqSection;