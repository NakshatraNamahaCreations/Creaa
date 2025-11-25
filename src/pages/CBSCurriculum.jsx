import banner2 from '../assets/homebanner/banner2.jpeg';
import cbscImage from '../assets/elementmontessari/cbsc.jpg';
import aset2 from '../assets/homepicture/aset-2.png';
import aset3 from '../assets/homepicture/aset-3.png';
import './CBSCurriculum.css';

const CBSCurriculum = () => {
  return (
    <div className="cbs-curriculum-page">
      {/* Banner Section */}
      <div className="cbs-banner-section">
        <div 
          className="cbs-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="cbs-banner-overlay"></div>
          <div className="cbs-heading-wrapper">
            <h2 className="elementor-heading-title cbs-title">
              CBSC Curriculum
            </h2>
          </div>
        </div>
      </div>

      {/* CBSE Curriculum Content Section */}
      <div className="elementor-section elementor-section-boxed cbse-content-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-390134a animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-f36edbc elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default">CENTRAL BOARD OF SECONDARY EDUCATION (CBSE) CURRICULUM</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-02685db elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default">CREAA is affiliated to the CBSE board and follows English as the medium of instruction. It has a pattern to include the subjects in its curriculum, English as the First language and Kannada/Hindi as a Second language from Grade 1.</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-fcf5c41 elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    fetchPriority="high" 
                    decoding="async" 
                    width="500" 
                    height="323" 
                    src={aset2}
                    className="attachment-full size-full wp-image-461"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image with Overlaid Illustrations */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-cbse-image animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="cbse-image-wrapper">
                {/* CBSE Image - Round shape, positioned lower */}
                <div className="elementor-element elementor-element-cbse-img-widget elementor-widget elementor-widget-image">
                  <div className="elementor-widget-container">
                    <div className="cbse-circle-wrapper">
                      <img 
                        decoding="async" 
                        width="500" 
                        height="500" 
                        src={cbscImage}
                        className="cbse-main-image"
                        alt="CBSE Students"
                      />
                    </div>
                  </div>
                </div>
                {/* Overlaid Illustrations - aset3 on top */}
                <div className="cbse-illustrations">
                  <img 
                    src={aset3} 
                    alt="Educational Illustration" 
                    className="cbse-illustration-img"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Three Column Cards Section */}
      <div className="elementor-section elementor-section-boxed cards-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Column 1 - Elementary Montessori */}
          <div className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-09d3bc1 animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-7e3f327 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-title">Elementary Montessori – Level 1 (Grade 1 - 3) & Level 2 (Grade 4 – 6):</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-9322f9b elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-description">Lower Primary classes have an ongoing assessment and evaluation as a part of everyday activity. Students are assessed through worksheets and day to day activities. Student portfolios are maintained which contain the work samples and worksheets of every day activity.</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 - Grade 7-10 */}
          <div className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-494560b animated fadeInUp">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-e92b4f5 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-title">Grade 7 - 10:</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-1ba90c7 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-description">Evaluation is based on the student's performance during the entire year and due weight age is given to all the tests/examinations, assignments and project work.</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Specialized Counsellor */}
          <div className="elementor-column elementor-col-33 elementor-top-column elementor-element elementor-element-2568690 animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-48bf485 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-title">Specialized Counsellor:</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-39ff162 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default card-description">CREAA provides a specialized counselling support for its children as part of an academic activity. Specialized counsellors always have a positive impact on the students they work with. The specialized counsellor collects complete information of the child who is in need of help be it academic or emotional help. The counsellor, makes an observation of the child's area of concern in order to understand the issue.</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CBSCurriculum;
