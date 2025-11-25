import { useState, useEffect } from 'react';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    // Group 1 (Dot 1)
    {
      id: 1,
      name: "Shreya",
      text: "Teaching and Learning methods are very diversified.",
      image: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 2,
      name: "Aarav", 
      text: "My mentor is approachable and guides me in my future aspirations as well.",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 3,
      name: "Shravan",
      text: "My son loves the sessions and I can already see the change.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    // Group 2 (Dot 2)
    {
      id: 4,
      name: "Priya",
      text: "The personalized attention helps my child excel in academics.",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 5,
      name: "Rahul",
      text: "Excellent teaching methodology and very supportive faculty.",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 6,
      name: "Anita",
      text: "My daughter has improved significantly in her studies.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    // Group 3 (Dot 3)
    {
      id: 7,
      name: "Vikram",
      text: "The school provides excellent holistic development for children.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 8,
      name: "Meera",
      text: "Outstanding curriculum and dedicated teachers make all the difference.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 9,
      name: "Arjun",
      text: "My son's confidence has grown tremendously since joining here.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
    }
  ];

  const cardsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);
  
  const getCurrentTestimonials = () => {
    const startIndex = currentSlide * cardsPerPage;
    return testimonials.slice(startIndex, startIndex + cardsPerPage);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalPages);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials-section" id="xs_testi_10">
      <div className="elementor-container">
        <div className="elementor-column">
          <div className="elementor-widget-wrap">
            
            {/* Section Header */}
            <section className="testimonials-header-section">
              <div className="elementor-container">
                <div className="elementor-column">
                  <div className="elementor-widget-wrap">
                    <div className="elementor-element elementor-widget-heading">
                      <div className="elementor-widget-container">
                        <div className="ekit-wid-con">
                          <div className="ekit-heading elementskit-section-title-wraper center">
                            <h3 className="ekit-heading--title elementskit-section-title">TESTIMONIALS</h3>
                            <div className="ekit-heading__description">
                              <p>What People Say</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials Slider */}
            <section className="testimonials-slider-section">
              <div className="elementor-container">
                <div className="elementor-column">
                  <div className="elementor-widget-wrap">
                    <div className="elementor-element elementor-widget-testimonial">
                      <div className="elementor-widget-container">
                        <div className="ekit-wid-con">
                          <div className="elementskit-testimonial-slider ekit_testimonial_style_5 arrow_inside slider-dotted">
                            <div className="ekit-main-swiper">
                              <div className="swiper-wrapper">
                                {getCurrentTestimonials().map((testimonial, index) => (
                                  <div 
                                    key={testimonial.id}
                                    className="swiper-slide swiper-slide-active"
                                  >
                                    <div className="swiper-slide-inner">
                                      <div className="elementskit-single-testimonial-slider elementskit-testimonial-slider-block-style elementskit-testimonial-slider-block-style-two">
                                        
                                        {/* Header with Stars and Quote */}
                                        <div className="elementskit-commentor-header">
                                          <ul className="elementskit-stars">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                              <li key={star}>
                                                <a>
                                                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                    <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
                                                  </svg>
                                                </a>
                                              </li>
                                            ))}
                                          </ul>
                                          <div className="elementskit-icon-content elementskit-watermark-icon">
                                            <i aria-hidden="true" className="fasicon icon-quote">❝</i>
                                          </div>
                                        </div>

                                        {/* Testimonial Content */}
                                        <div className="elementskit-commentor-content">
                                          <p>{testimonial.text}</p>
                                        </div>

                                        {/* Author Bio */}
                                        <div className="elementskit-commentor-bio">
                                          <div className="elementkit-commentor-details">
                                            <div className="elementskit-commentor-image ekit-testimonial--avatar">
                                              <img 
                                                decoding="async" 
                                                src={testimonial.image} 
                                                title={testimonial.name} 
                                                alt={testimonial.name}
                                                onError={(e) => {
                                                  e.target.style.display = 'none';
                                                }}
                                                onLoad={(e) => {
                                                  e.target.style.display = 'block';
                                                }}
                                              />
                                            </div>
                                            <div className="elementskit-profile-info">
                                              <strong className="elementskit-author-name">{testimonial.name}</strong>
                                              <span className="elementskit-author-des"></span>
                                            </div>
                                          </div>
                                        </div>

                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Pagination Dots */}
                              <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets">
                                {Array.from({ length: totalPages }, (_, index) => (
                                  <span 
                                    key={index}
                                    className={`swiper-pagination-bullet ${index === currentSlide ? 'swiper-pagination-bullet-active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    tabIndex="0"
                                    role="button"
                                    aria-label={`Go to slide ${index + 1}`}
                                  ></span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
