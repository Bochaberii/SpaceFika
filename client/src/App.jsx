import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGraduationCap, 
  faUserTie, 
  faUsers, 
  faSchool, 
  faRocket, 
  faCode, 
  faTrophy, 
  faLaptopCode, 
  faHeart, 
  faChevronLeft, 
  faChevronRight, 
  faQuoteLeft, 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt 
} from '@fortawesome/free-solid-svg-icons';

function App() {
  const teamSlides = [
    { name: 'Billy', role: 'Role Title', image: '/images/billy.png' },
    { name: 'Wonder', role: 'Role Title', image: '/images/wonder.jpeg' },
    { name: 'Glenn', role: 'Role Title', image: '/images/glenn.jpeg' },
    { name: 'Juliet', role: 'Role Title', image: '/images/juliet.jpeg' },
    { name: 'Philen', role: 'Role Title', image: '/images/philen.jpg' },
    { name: 'Johntee', role: 'Role Title', image: '/images/johntee.jpeg' },
    { name: 'Sandra', role: 'Role Title', image: '/images/Sandra.jpeg' },
  ];
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + teamSlides.length) % teamSlides.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % teamSlides.length);
  };

  const currentSlide = teamSlides[activeSlide];

  return (
    <main>
      <Navbar />
      <section className='heroSection'>
        <div className='heroContent'>
          <h1>Launching Ideas, Touching the Sky</h1>
          <p>
            Empowering Kenyan youth with practical space science and engineering skills through
            the CanSat program, creating a pipeline of talent to establish Kenya as a leading
            African space hub.
          </p>
        </div>
      </section>

      <section className='pathSection'>
        <div className='pathHeader'>
          <h2>Choose Your Path</h2>
          <p>
            Whether you're a student eager to learn or a professional looking to partner with us,
            we have something for you
          </p>
        </div>

        <div className='pathCards'>
          <article className='pathCard'>
            <div className='pathIcon studentIcon'>
               <FontAwesomeIcon icon={faGraduationCap} />
            </div>
            <h3>I'm a Student</h3>
            <p>
              Explore our training programs and e-learning platform to start your journey in space
              science and engineering
            </p>
            <button className='pathButton studentPrimary'>View Training Program</button>
            <button className='pathButton studentSecondary'>Access E-Learning Platform</button>
          </article>

          <article className='pathCard'>
            <div className='pathIcon professionalIcon'>
               <FontAwesomeIcon icon={faUserTie} />
            </div>
            <h3>I'm a Professional</h3>
            <p>
              Discover partnership opportunities and learn how your organization can support the
              next generation of space innovators
            </p>
            <button className='pathButton professionalPrimary'>Explore Partnerships</button>
            <button className='pathButton professionalSecondary'>Get in Touch</button>
          </article>
        </div>
      </section>

      <section className='journeySection'>
        <div className='journeyHeader'>
          <h2>Our Journey So Far</h2>
          <p>These milestones represent our commitment to developing Kenya's space technology sector</p>
        </div>

        <div className='milestoneGrid'>
          <article className='milestoneCard'>
            <div className='milestoneIcon'>
               <FontAwesomeIcon icon={faUsers} />
            </div>
            <h3>100+</h3>
            <p>Students Empowered</p>
          </article>

          <article className='milestoneCard'>
            <div className='milestoneIcon'>
               <FontAwesomeIcon icon={faSchool} />
            </div>
            <h3>3</h3>
            <p>Schools Reached</p>
          </article>

          <article className='milestoneCard'>
            <div className='milestoneIcon'>
               <FontAwesomeIcon icon={faRocket} />
            </div>
            <h3>1</h3>
            <p>CanSat Launch</p>
          </article>
        </div>

        <div className='missionPanel'>
          <h3>Our Mission</h3>
          <p>
            To empower Kenyan youth with practical space science and engineering skills through the
            CanSat program, creating a pipeline of talent to establish Kenya as a leading African
            space hub.
          </p>
        </div>
      </section>

      <section className='productsSection'>
        <div className='productsHeader'>
          <h2>CanSat Products</h2>
          <p>Comprehensive programs designed to provide hands-on satellite engineering experience</p>
        </div>

        <div className='productsGrid'>
          <article className='productCard productCardBlue'>
            <div className='productIcon'>
                <FontAwesomeIcon icon={faCode} />
            </div>
            <h3>CanSat Training</h3>
            <p>
              We empower students to master the art of design and engineering. In our sessions,
              they will confidently create and build their own launchable CanSats. They will
              explore a wide range of payload options, allowing them to customize their projects
              and express their unique vision. Join us shaping the future of innovation and space
              exploration!
            </p>
            <button className='productButton'>Learn More</button>
          </article>

          <article className='productCard productCardPink'>
            <div className='productIcon'>
                <FontAwesomeIcon icon={faTrophy} />
            </div>
            <h3>CanSat Launch Competition</h3>
            <p>
              The Annual CanSat Launch Competition takes place over the course of three exciting
              days, teams will arrive, prepare and showcase their innovative CanSat designs. Day
              two is all about launching those creations into the sky using either an air balloon
              or rocket, while the final day features presentations where teams pitch their
              findings to our esteemed judges!
            </p>
            <button className='productButton'>Learn More</button>
          </article>

          <article className='productCard productCardGreen'>
            <div className='productIcon'>
                <FontAwesomeIcon icon={faLaptopCode} />
            </div>
            <h3>CanSat E-learning</h3>
            <p>
              Welcome to our self-paced CanSat curriculum! Through our online learning platform,
              students have the flexibility to learn at their own pace how to design and build
              their own CanSat. Once you decide on your design and build specifications, we'll
              deliver the necessary materials right to your doorstep. Get ready for an exciting
              launch day as you customize your CanSat and see your hard work come to life!
            </p>
            <button className='productButton'>Learn More</button>
          </article>

          <article className='productCard productCardOrange'>
            <div className='productIcon'>
                <FontAwesomeIcon icon={faHeart} />
            </div>
            <h3>X Factor Projects</h3>
            <p>
              Support our X Factor projects and help students from disadvantaged communities gain
              practical skills by building and launching their CanSats. By partnering with us, your
              organization can fulfill its CSR mandate while making a tangible impact the lives of
              young innovators. Together, we can empower the next generation and inspire a brighter
              future.
            </p>
            <button className='productButton'>Learn More</button>
          </article>
        </div>
      </section>

      <section className='partnershipSection'>
        <div className='partnershipHeader'>
          <h2>Our Partners & Clients</h2>
          <p>Collaborating with leading organizations to advance space education in Kenya</p>
        </div>

        <div className='partnerGrid'>
          <article className='partnerCard'>
            <div className='partnerLogoPlaceholder'>
              <img src='/images/innovate_uk_logo.png' alt='Innovate UK logo' className='partnerLogoImage' />
            </div>
            <h3>Innovate UK</h3>
          </article>

          <article className='partnerCard'>
            <div className='partnerLogoPlaceholder'>
              <img src='/images/leo_sky_logo.svg' alt='Leo Sky Africa logo' className='partnerLogoImage' />
            </div>
            <h3>Leo Sky Africa</h3>
          </article>

          <article className='partnerCard'>
            <div className='partnerLogoPlaceholder'>
              <img src='/images/riis_logo.png' alt='RIIS logo' className='partnerLogoImage' />
            </div>
            <h3>RIIS</h3>
          </article>
        </div>

        <div className='partnerCta'>
          <h3>Become a Partner</h3>
          <p>
            Join us in empowering the next generation of space scientists and engineers. Partner
            with CanSat Kenya to make a lasting impact on Kenya's technology sector.
          </p>
          <button className='partnerCtaButton'>Partnership Opportunities</button>
        </div>
      </section>

      <section className='teamSection'>
        <div className='teamHeader'>
          <h2>Meet The Team</h2>
          <p>
            Our founding team is made up of highly skilled professionals from diverse backgrounds,
            each equipped with a profound understanding of what it takes to cultivate the next
            generation of space problem solvers. We are unwavering in our commitment to
            collaboration and innovation, ready to tackle the challenges of the future and inspire
            the leaders of tomorrow in this exhilarating field.
          </p>
        </div>

        <div className='teamSliderCard'>
          {currentSlide.image ? (
            <img src={currentSlide.image} alt={currentSlide.name} className='teamImage' />
          ) : (
            <div className='teamImagePlaceholder' />
          )}
          <h3>{currentSlide.name}</h3>
          <p className='teamRole'>{currentSlide.role}</p>
          <p className='teamDescription'>
            Brief description of team member's background, expertise, and contribution to CanSat
            Kenya.
          </p>

          <div className='sliderControls'>
            <button type='button' className='sliderArrow' onClick={prevSlide} aria-label='Previous slide'>
               <FontAwesomeIcon icon={faChevronLeft} />
            </button>

            <div className='sliderDots'>
              {teamSlides.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type='button'
                  className={`sliderDot ${index === activeSlide ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button type='button' className='sliderArrow' onClick={nextSlide} aria-label='Next slide'>
               <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
      </section>

      <section className='successSection'>
        <div className='successHeader'>
          <h2>Student Success Stories</h2>
          <p>Hear from students whose lives have been transformed by the CanSat program</p>
        </div>

        <div className='successToolbar'>
          <button type='button' className='viewAllButton'>View all</button>
          <div className='successNav'>
            <button type='button' className='successArrow' aria-label='Previous stories'>
               <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button type='button' className='successArrow' aria-label='Next stories'>
               <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>

        <div className='storyGrid'>
          <article className='storyCard'>
            <div className='quoteMark'>
               <FontAwesomeIcon icon={faQuoteLeft} />
            </div>
            <p className='storyText'>
              "The CanSat program at my primary school in Machakos was an unforgettable
              experience! My team participated in the egg parachute challenge, and I'm proud to say
              we won. It was a fantastic opportunity to learn and grow while having fun with my
              classmates."
            </p>
            <div className='storyAuthor'>
              <div className='storyAvatar'>D</div>
              <h3>David from Machakos</h3>
            </div>
          </article>

          <article className='storyCard'>
            <div className='quoteMark'>
               <FontAwesomeIcon icon={faQuoteLeft} />
            </div>
            <p className='storyText'>
              "CanSat Kenya provided me with valuable training, and I was able to successfully code
              an LED to blink using Arduino. My goal is to develop a cansat that I can deploy using
              my drone and also participate in the CanSat competition."
            </p>
            <div className='storyAuthor'>
              <div className='storyAvatar'>E</div>
              <h3>Emily from Runda</h3>
            </div>
          </article>

          <article className='storyCard'>
            <div className='quoteMark'>
               <FontAwesomeIcon icon={faQuoteLeft} />
            </div>
            <p className='storyText'>
              "The CanSat Kenya training has opened my eyes. I never realized that the moon is a
              natural satellite until now. This knowledge has sparked my curiosity and appreciation
              for our celestial neighbors. I'm excited to learn more about the universe and its
              fascinating components!"
            </p>
            <div className='storyAuthor'>
              <div className='storyAvatar'>J</div>
              <h3>John from Embu</h3>
            </div>
          </article>
        </div>
      </section>

      <section className='contactSection'>
        <div className='contactHeader'>
          <h2>Get In Touch</h2>
          <p>
            Have questions about our programs or interested in partnering with us? We'd love to hear
            from you.
          </p>
        </div>

        <div className='contactInfo'>
          <div className='contactItem'>
            <div className='contactIcon'>
               <FontAwesomeIcon icon={faPhone} />
            </div>
            <div>
              <h3>Phone</h3>
              <p>+254725921169</p>
            </div>
          </div>

          <div className='contactItem'>
            <div className='contactIcon'>
               <FontAwesomeIcon icon={faEnvelope} />
            </div>
            <div>
              <h3>Email</h3>
              <p>cansatkenya@gmail.com</p>
            </div>
          </div>

          <div className='contactItem'>
            <div className='contactIcon'>
               <FontAwesomeIcon icon={faMapMarkerAlt} />
            </div>
            <div>
              <h3>Location</h3>
              <p>University Way, Nairobi Kenya</p>
            </div>
          </div>
        </div>

        <form className='contactForm'>
          <label htmlFor='fullName'>Full Name</label>
          <input id='fullName' type='text' placeholder='Your name' />

          <label htmlFor='emailAddress'>Email Address</label>
          <input id='emailAddress' type='email' placeholder='your.email@example.com' />

          <label htmlFor='subject'>Subject</label>
          <input id='subject' type='text' placeholder='How can we help?' />

          <label htmlFor='message'>Message</label>
          <textarea id='message' placeholder='Tell us more...' rows={4} />

          <button type='button' className='contactSubmit'>Send Message</button>
        </form>
      </section>
      <Footer />
      
    </main>
  );  
}

export default App;

