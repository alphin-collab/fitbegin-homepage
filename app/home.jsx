'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ChartNoAxesCombined, Dumbbell, LockKeyhole,
  Menu, PersonStanding, ShowerHead, Soup, ThumbsUp, UsersRound, X,
} from 'lucide-react';

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Blog', 'blog'],
  ['Services', 'services'], ['Trainers', 'trainers'],
];

const facilities = [
  { title: '1 - 1 Trainer', icon: PersonStanding, color: 'lilac', text: 'Personalized training tailored to your goals, with full attention from a certified expert to maximize results.' },
  { title: 'Nutrition Plan', icon: Soup, color: 'mint', text: 'Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.' },
  { title: 'Exclusive Instruments', icon: Dumbbell, color: 'yellow', text: 'Fully equipped with the latest smart technology to deliver precise, high-quality output and results.' },
  { title: 'Shower Facility', icon: ShowerHead, color: 'blue', text: 'Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.' },
  { title: 'Personal Locker', icon: LockKeyhole, color: 'pink', text: 'Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.' },
  { title: 'Fitness Community', icon: UsersRound, color: 'gray', text: 'A motivating global fitness community with expert trainers, group workouts, and modern facilities.' },
];

const services = [
  { title: 'Personal Training', image: 'training', color: 'lime', text: 'Work one-on-one with a coach to build a training plan around your goals, schedule, and experience.' },
  { title: 'Assessments', image: 'assessment', color: 'sky', text: 'Start with a fitness assessment that helps you understand your baseline and track your progress.' },
  { title: 'Group Fitness Classes', image: 'classes', color: 'purple', text: 'Move together in energizing, instructor-led classes for a range of fitness levels.' },
  { title: 'Nutrition Coaching', image: 'nutrition', color: 'rose', text: 'Build sustainable eating habits with practical, personalized nutrition coaching.' },
];

const trainers = [
  { name: 'Alex Carter', role: 'Strength Coach', image: 'alex', text: 'Alex helps members build strength through practical, progressive training.' },
  { name: 'Iron Zen', role: 'Fitness Coach', image: 'zen', text: 'Zen brings an encouraging approach to balanced, full-body fitness.' },
  { name: 'FlexFuel', role: 'Cardio Trainer', image: 'flex', text: 'FlexFuel specializes in endurance and approachable cardio sessions.' },
  { name: 'Andy Joy', role: 'Bodybuilding Coach', image: 'andy', text: 'Andy guides members through focused muscle-building programs.' },
];

const reviews = [
  { name: 'Celia Almeda', role: 'Corporate Professional', image: 'celia', color: 'rose', text: 'Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!' },
  { name: 'Caleb Hart', role: 'Fitness Enthusiast', image: 'caleb', color: 'peach', text: "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!" },
  { name: 'Harper Quinn', role: 'Homemaker', image: 'harper', color: 'green', text: 'I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.' },
];

const categories = ['Medical Knowledge', 'Bodybuilding', 'Reggie Food', 'Sickness', 'Life Style', 'Diet', 'Diseases', 'Healthy Food'];
const articles = [
  { title: 'Best Full-Body Home Gym Machines!', category: 'Bodybuilding', text: 'A compact home gym can cover the basics with a few versatile tools. Adjustable dumbbells, resistance bands, and a sturdy bench are useful starting points. Choose equipment that fits your space and supports the movements you enjoy.' },
  { title: 'Ready, Set, Go! How to Start Running to Stay Fit', category: 'Life Style', text: 'Start with a comfortable walk and alternate short periods of easy running with recovery walks. Keep the effort conversational, rest between sessions, and gradually increase your time as you feel ready.' },
  { title: 'Overcoming Laziness in Sports', category: 'Life Style', text: 'Make your next workout easy to start. Set out your clothes, choose a realistic time, and invite a friend. Small, repeatable sessions can help build momentum.' },
  { title: 'Athletic Training Is Often Hard: Styles of Training', category: 'Medical Knowledge', text: 'Training can include strength work, aerobic conditioning, mobility, and skill practice. A balanced schedule leaves room for recovery and adapts to your experience.' },
  { title: 'How to Read Golf Green Grain Like a Pro', category: 'Life Style', text: 'The direction of grass growth can influence how a putt rolls. Observe the surface from different angles and practice reading the green before you play.' },
  { title: 'Building a Balanced Plate', category: 'Healthy Food', text: 'A balanced meal can combine vegetables, a protein source, and a carbohydrate you enjoy. Adjust portions to your needs and preferences.' },
  { title: 'Everyday Nutrition Habits', category: 'Diet', text: 'Regular meals, hydration, and a variety of foods can support an active routine. A qualified professional can help with individual dietary needs.' },
  { title: 'Planning Your Recovery Days', category: 'Sickness', text: 'When you feel unwell, prioritize rest and seek advice from a qualified clinician if you are unsure when to resume exercise.' },
  { title: 'Staying Active With a Health Condition', category: 'Diseases', text: 'A healthcare professional can help you choose activities that fit your condition and current abilities. Start with an agreed plan and adjust as needed.' },
  { title: 'Simple Meals for Busy Weeks', category: 'Reggie Food', text: 'Prepare a few flexible ingredients ahead of time. Grains, vegetables, and a favorite protein can make quick meals easier throughout the week.' },
];

function Picture({ name, alt = '', className = '' }) {
  return <img className={className} src={`/images/${name}.webp`} alt={alt} />;
}

function SectionHeading({ eyebrow, title, children }) {
  return <div className="section-heading">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

function Modal({ modal, setModal }) {
  const dialog = useRef(null);
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState(modal?.category || 'All');

  useEffect(() => {
    setStatus('');
    if (modal && !dialog.current.open) dialog.current.showModal();
    if (!modal && dialog.current.open) dialog.current.close();
  }, [modal]);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus('Submitting…');
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      localStorage.setItem('fitbegin-consultation', JSON.stringify({ ...values, date: new Date().toISOString() }));
      setStatus('Your request has been saved on this device for this demo.');
      form.reset();
    } catch (error) {
      setStatus(error.message || 'Unable to save your request. Please try again.');
    }
  }

  return <dialog ref={dialog} className="dialog" onClose={() => setModal(null)}
    onClick={(event) => { if (event.target === dialog.current) setModal(null); }}>
    {modal && <div className="dialog-content">
      <button className="close-button" aria-label="Close dialog" onClick={() => setModal(null)}><X size={20} /></button>
      {modal.type === 'consultation' ? <>
        <span className="eyebrow">FitBegin coaching</span>
        <h2>Request a bespoke call</h2>
        <p>Tell us a little about yourself to save a consultation request on this device.</p>
        <form className="dialog-form" onSubmit={submit}>
          <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
          <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label>Fitness goal<select name="goal" defaultValue="General fitness"><option>General fitness</option><option>Strength training</option><option>Group classes</option><option>Nutrition coaching</option></select></label>
          <button className="solid-button" type="submit">Save request <ArrowRight size={16} /></button>
          <p role="status" className="form-status">{status}</p>
        </form>
      </> : modal.type === 'library' ? <>
        <span className="eyebrow">FitBegin journal</span><h2>Explore the blog</h2>
        <label className="filter-label">Filter by category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {['All', ...categories].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <div className="article-list">
          {articles.filter((item) => category === 'All' || item.category === category).map((item) =>
            <button key={item.title} onClick={() => setModal({ type: 'article', item })}>{item.title}<ArrowRight size={16} /></button>)}
          {!articles.some((item) => category === 'All' || item.category === category) && <p>No articles in this category yet.</p>}
        </div>
      </> : <>
        <span className="eyebrow">{modal.type === 'article' ? modal.item.category : modal.type}</span>
        <h2>{modal.item.title || modal.item.name}</h2>
        {modal.item.role && <p className="dialog-role">{modal.item.role}</p>}
        <p>{modal.item.text}</p>
        {(modal.type === 'service' || modal.type === 'trainer') &&
          <button className="solid-button" onClick={() => setModal({ type: 'consultation' })}>Request a call <ArrowRight size={16} /></button>}
        {modal.type === 'article' && <button className="outline-button" onClick={() => setModal({ type: 'library' })}>All articles <ArrowRight size={16} /></button>}
      </>}
    </div>}
  </dialog>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [modal, setModal] = useState(null);
  const [newsletterStatus, setNewsletterStatus] = useState('');

  useEffect(() => {
    function update() {
      let current = 'home';
      const threshold = window.innerHeight * 0.35;
      for (const id of ['home', 'about', 'services', 'trainers', 'blog']) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= threshold) current = id;
      }
      setActive(current);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  const consult = () => { setMenuOpen(false); setModal({ type: 'consultation' }); };
  const article = (index) => setModal({ type: 'article', item: articles[index] });
  const info = (title, text) => setModal({ type: 'information', item: { title, text } });

  async function subscribe(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get('email');
    setNewsletterStatus('Saving…');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      localStorage.setItem('fitbegin-newsletter', email);
      setNewsletterStatus('Email saved on this device for the demo.');
      form.reset();
    } catch (error) {
      setNewsletterStatus(error.message || 'Unable to save. Please try again.');
    }
  }

  return <>
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>FITBEGIN</a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => { setActive(id); setMenuOpen(false); }}>{label}</a>)}
          <button className="mobile-call" onClick={consult}>Bespoke Call</button>
        </nav>
        <button className="header-call" onClick={consult}>Bespoke Call</button>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-outline" aria-hidden="true">FITNESS CLUB</div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> Unleash your potential</div>
            <h1>Once you start<br /><span>EXERCISING</span><br />Never Stop</h1>
            <p>As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
            <div className="stats">
              <div><strong>500+</strong><small>Members</small></div>
              <div><strong>50+</strong><small>Trainers</small></div>
            </div>
          </div>
          <Picture name="hero-art" alt="Athlete in midair above a purple fitness platform" className="hero-art" />
        </div>
      </section>

      <section className="container facilities section-space" id="facilities">
        <SectionHeading eyebrow="Why choose us" title="Top Facilities">Discover a wide range of premium amenities designed to enhance your workout<br className="desktop-break" /> experience and support your fitness goals perfectly.</SectionHeading>
        <div className="facility-grid">
          {facilities.map(({ title, icon: Icon, color, text }) => <article className={`facility-card ${color}`} key={title}>
            <div className="facility-icon"><Icon size={25} strokeWidth={2.2} /></div>
            <h3>{title}</h3><p>{text}</p>
            <Icon className="watermark" aria-hidden="true" />
          </article>)}
        </div>
      </section>

      <section className="container about-panel" id="about">
        <div className="about-copy">
          <span className="tag">About Company</span>
          <h2>We believe in doing the right thing</h2>
          <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
          <div className="about-metrics">
            {[['Growth', ThumbsUp], ['Revenue', ChartNoAxesCombined]].map(([label, Icon]) => <div key={label}>
              <span><Icon size={20} /></span><h3>{label}</h3><p>Our mission’s to drive grow &amp; improve progress.</p>
            </div>)}
          </div>
          <button className="outline-button" onClick={() => info('About FitBegin', 'FitBegin brings coaching, training spaces, and a supportive fitness community together. Explore our services and meet the coaches to find your starting point.')}>Learn More <ArrowRight size={16} /></button>
        </div>
        <Picture name="about" alt="Members taking a group fitness class" className="about-image" />
      </section>

      <section className="container services section-space" id="services">
        <SectionHeading title="Services">Train smarter, eat better, and recover faster with our complete range of services.</SectionHeading>
        <div className="service-grid">
          {services.map((item) => <button key={item.title} className={`service-card ${item.color}`} onClick={() => setModal({ type: 'service', item })}>
            <Picture name={item.image} />
            <span className="service-bottom"><strong>{item.title}</strong><span className="round-arrow"><ArrowUpRight size={20} /></span></span>
          </button>)}
        </div>
      </section>

      <section className="container club-panel">
        <div className="club-copy">
          <span className="dark-tag">Premium Fitness Experience</span>
          <h2>Build your best body at our <span>fitness club</span></h2>
          <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
          <a className="outline-button dark-button" href="#services">Explore Now <ArrowRight size={16} /></a>
        </div>
        <Picture name="club-collage" alt="Fitness club equipment, coaching and group training" className="club-image" />
      </section>

      <section className="container trainers section-space" id="trainers">
        <SectionHeading title="Our Trainers">Dedicated to helping you achieve your fitness goals with personalized guidance and motivation.</SectionHeading>
        <div className="trainer-grid">
          {trainers.map((item) => <button className="trainer-card" key={item.name} onClick={() => setModal({ type: 'trainer', item })}>
            <span className="trainer-arch"><span className="trainer-circle" /><Picture name={item.image} alt={item.name} /></span>
            <span className="trainer-label"><strong>{item.name}</strong><small>{item.role}</small></span>
          </button>)}
        </div>
      </section>

      <section className="container testimonials section-space">
        <SectionHeading title="Testimonial">See what our customers have to say about their experience working with us.</SectionHeading>
        <div className="review-grid">
          {reviews.map((item) => <article className={`review-card ${item.color}`} key={item.name}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <Picture name={item.image} alt="" className="review-avatar" />
            <blockquote>“ {item.text} ”</blockquote>
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <h3>{item.name}</h3><p>{item.role}</p>
          </article>)}
        </div>
      </section>

      <section className="container blog section-space" id="blog">
        <div className="blog-heading"><h2>BLOG</h2><button className="outline-button" onClick={() => setModal({ type: 'library' })}>Read Our Blog <ArrowRight size={16} /></button></div>
        <button className="blog-feature" onClick={() => article(0)}>
          <Picture name="blog-feature" />
          <span className="feature-caption"><small>Category. GYM &nbsp;│&nbsp; 22 Feb</small><strong>{articles[0].title}</strong></span>
        </button>
        <div className="blog-grid">
          <article className="blog-tile lime">
            <button className="tile-title" onClick={() => article(1)}>{articles[1].title}</button>
            <p>Walking is recognized as a safe and effective mode of exercise when the goal is to improve fitness, health, or both. Something as simple as a daily brisk walk can help someone ...</p>
            {[4, 6].map((index) => <button key={index} className="related-link" onClick={() => article(index)}>{articles[index].title} <ArrowRight size={16} /></button>)}
          </article>
          <button className="blog-tile sky runner-tile" onClick={() => article(2)}><strong>{articles[2].title}</strong><Picture name="runner" /></button>
          <button className="blog-tile athletic-tile" onClick={() => article(3)}><Picture name="athletic" /><strong>{articles[3].title}</strong></button>
          <div className="blog-tile purple category-tile">
            <div className="chips">{categories.map((item) => <button key={item} onClick={() => setModal({ type: 'library', category: item })}>{item}</button>)}</div>
            <button className="category-link" onClick={() => setModal({ type: 'library' })}>View All Categories <span className="round-arrow"><ArrowRight size={18} /></span></button>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand"><a className="brand" href="#home">FITBEGIN</a><p>Personal coaching, inspiring spaces, and a community built around your fitness journey.</p>
            <div className="footer-status"><small>FitBegin community</small><strong>500+ members</strong></div>
            <div className="socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href="https://www.behance.net/" target="_blank" rel="noreferrer" aria-label="Behance">Bē</a>
            </div>
          </div>
          <div><h3>Explore</h3><a href="#facilities">Facilities</a><a href="#services">Services</a><a href="#trainers">Trainers</a><a href="#blog">Fitness Journal</a></div>
          <div><h3>Company</h3><a href="#about">About Us</a>
            <button onClick={() => info('Press & Awards', 'For press enquiries, please use the bespoke call form to save your contact details.')}>Press &amp; Awards</button>
            <button onClick={() => info('Privacy Policy', 'This demo stores form details in your browser on this device. You can remove them by clearing this site’s local storage.')}>Privacy Policy</button>
            <button onClick={() => info('Terms & Conditions', 'This site is a demonstration of the FitBegin homepage. Services and coaching information are illustrative.')}>Term &amp; Condition</button>
          </div>
          <div className="newsletter"><h3>Signal Alerts</h3><p>Get fitness news, training tips, and updates from the FitBegin community.</p>
            <form onSubmit={subscribe}><input type="email" name="email" placeholder="you@email.com" aria-label="Email for alerts" required maxLength={254} /><button type="submit">Notify</button></form>
            <small role="status">{newsletterStatus || 'No spam. Just fitness updates.'}</small>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 FitBegin. Crafted for motion.</span><button onClick={consult}>Request a bespoke call</button></div>
      </div>
    </footer>
    <Modal key={modal?.type === 'library' ? `library-${modal.category || 'all'}` : 'main'} modal={modal} setModal={setModal} />
  </>;
}
