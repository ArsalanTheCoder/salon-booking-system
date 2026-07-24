import "./TestimonialCard.css";

function TestimonialCard({ testimonial }) {
  const stars = Array(5)
    .fill(0)
    .map((_, i) => (
      <span
        key={i}
        className={i < testimonial.rating ? "star filled" : "star"}
      >
        ★
      </span>
    ));

  return (
    <div className="testimonial-card">
      <div className="stars-container">{stars}</div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <div className="testimonial-author">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="author-avatar"
        />
        <div className="author-info">
          <h4>{testimonial.name}</h4>
          <span>{testimonial.date}</span>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
