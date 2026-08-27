'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Award, Boxes, Braces, BriefcaseBusiness, Check, ChevronRight, Cloud, Code2, Database, GitBranch, Github, Home as HomeIcon, Layers3, Linkedin, Mail, Send, Server, ShoppingBag, Sparkles, Star, UserRound, Users } from 'lucide-react'

const skills = [
  { name: 'React', mark: 'R', category: 'Frontend', description: 'Interactive, component-driven interfaces', icon: Code2, accent: '#42d7ff' },
  { name: 'Next.js', mark: 'N', category: 'Framework', description: 'Fast, production-ready React applications', icon: Layers3, accent: '#a8b2c7' },
  { name: 'JavaScript', mark: 'JS', category: 'Language', description: 'Modern web experiences and workflows', icon: Braces, accent: '#ffd43b' },
  { name: 'PHP', mark: 'PHP', category: 'Backend', description: 'Reliable server-side business systems', icon: Server, accent: '#8a92d8' },
  { name: 'Laravel', mark: 'L', category: 'Framework', description: 'Scalable APIs and business applications', icon: Boxes, accent: '#ff5a5f' },
  { name: 'CodeIgniter 3', mark: 'CI3', category: 'Framework', description: 'Lightweight MVC applications and APIs', icon: Code2, accent: '#ee4323' },
  { name: 'Node.js', mark: 'NODE', category: 'Backend', description: 'Async services and data automation', icon: Server, accent: '#62d26f' },
  { name: 'MySQL', mark: 'SQL', category: 'Database', description: 'Structured, dependable application data', icon: Database, accent: '#4ea5ff' },
  { name: 'Firebase', mark: 'FB', category: 'Platform', description: 'Realtime data and cloud integrations', icon: Cloud, accent: '#ffb82e' },
  { name: 'Shopify', mark: 'S', category: 'Commerce', description: 'Optimized storefronts and operations', icon: ShoppingBag, accent: '#7bd34d' },
  { name: 'eBay APIs', mark: 'API', category: 'Integration', description: 'Inventory, listing and store automation', icon: GitBranch, accent: '#f45b96' },
  { name: 'GitHub', mark: 'GIT', category: 'Version Control', description: 'Collaborative source control and delivery', icon: Github, accent: '#c7c9d3' },
  { name: 'Docker', mark: 'D', category: 'DevOps', description: 'Consistent containerized environments', icon: Boxes, accent: '#2496ed' },
  { name: 'Cloud', mark: 'C', category: 'Deployment', description: 'Deployments, hosting and troubleshooting', icon: Cloud, accent: '#9a7cff' },
]

const projects = [
  {
    index: '01', title: 'eBay Inventory System', type: 'Commerce automation',
    problem: 'Managing listings, stock and pricing across multiple eBay stores was slow and error-prone.',
    role: 'Backend development & API integration', tech: ['Node.js', 'PHP', 'eBay API', 'MySQL', 'OAuth'],
    features: ['Real-time listing sync', 'Multi-store bulk processing', 'Stock & currency filters'],
    challenge: 'Built asynchronous data workflows to reliably process large inventories and keep internal records in sync.',
    accent: 'violet'
  },
  {
    index: '02', title: 'People of Play', type: 'Multi-platform product',
    problem: 'A single platform needed to combine a game store, social community and multi-vendor marketplace.',
    role: 'Full-stack Laravel developer', tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    features: ['Social features', 'Multi-vendor store', 'Game marketplace'],
    challenge: 'Connected several complex product experiences through one coherent account and commerce system.',
    link: 'https://www.peopleofplay.com/', accent: 'pop'
  },
  {
    index: '03', title: 'European Bronze', type: 'Shopify e-commerce',
    problem: 'The brand needed a responsive, search-friendly storefront with dependable product and order operations.',
    role: 'Shopify development & optimization', tech: ['Shopify', 'Liquid', 'SEO', 'Analytics'],
    features: ['Catalog & variants', 'Payments & shipping', 'Marketing automation'],
    challenge: 'Improved store performance, mobile usability and product discoverability while keeping operations simple.',
    link: 'https://www.europeanbronze.com/', accent: 'orange'
  },
  {
    index: '04', title: 'Project Management Tool', type: 'Business productivity platform',
    problem: 'Teams needed one workspace to organize projects, communicate, review tasks and track delivery time.',
    role: 'Full-stack product development', tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Real-time chat'],
    features: ['Project and task tracking', 'Team chat and collaboration', 'Timesheets and review workflow'],
    challenge: 'Combined project operations, chat, permissions and time tracking in a single role-aware dashboard.',
    link: 'https://demopmtool.ibrcloud.com/', accent: 'blue'
  }
]

const journey = [
  ['2019', 'Soham Web Solution', 'Developer', 'Built web products with CodeIgniter, Laravel, jQuery and MySQL.'],
  ['2022', 'IBR Infotech', 'Web Developer', 'Joined as a web developer, building business and commerce applications.'],
  ['2023–24', 'Product systems', 'Full-stack delivery', 'Shipped project management, rewards, multi-vendor and payment solutions.'],
  ['2025–26', 'Modern stack', 'Growing forward', 'Expanding into Node.js, React, Next.js, Docker and cloud deployment.'],
]

const capabilities = ['Admin dashboards', 'E-commerce websites', 'REST APIs', 'Payment integrations', 'Authentication systems', 'Business software', 'Deployment & troubleshooting']

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65, delay }}>{children}</motion.div>
}

function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 650, damping: 42 })
  const smoothY = useSpring(y, { stiffness: 650, damping: 42 })
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = e => { x.set(e.clientX); y.set(e.clientY); setVisible(true) }
    const leave = () => setVisible(false)
    const hover = e => setActive(Boolean(e.target.closest('a, button, input, textarea, .project-visual, .skill-row, .cap-item')))
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', hover)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', hover)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  return <>
    <motion.div className="cursor-dot" style={{ x, y }} animate={{ opacity: visible ? 1 : 0 }}/>
    <motion.div className="cursor-ring" style={{ x: smoothX, y: smoothY }} animate={{ opacity: visible ? 1 : 0, scale: active ? 1.65 : 1 }}/>
  </>
}

const dockItems = [
  { id: 'top', label: 'Home', icon: HomeIcon },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'work', label: 'Work', icon: BriefcaseBusiness },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'contact', label: 'Contact', icon: Mail },
]

function FloatingDock() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const sections = dockItems.map(item => document.getElementById(item.id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-25% 0px -55%', threshold: [0, .1, .25, .5] })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <motion.nav className="floating-dock" aria-label="Portfolio sections" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8, duration: .55 }}>
    {dockItems.map(({ id, label, icon: Icon }) => {
      const isActive = active === id
      return <a key={id} href={`#${id}`} className={isActive ? 'active' : ''} aria-label={label} aria-current={isActive ? 'location' : undefined} onClick={() => setActive(id)}>
        <Icon aria-hidden="true"/>
        <span className="dock-label">{label}</span>
        <span className="dock-tooltip" role="tooltip">{label}</span>
      </a>
    })}
  </motion.nav>
}

function ProjectVisual({ project }) {
  const isPop = project.title === 'People of Play'
  if (project.index === '01') return (
    <div className="project-visual project-screenshot">
      <img src="/projects/ebay-inventory-dashboard.png" alt="eBay inventory management system products dashboard"/>
      <span className="screenshot-label">Inventory management dashboard</span>
    </div>
  )
  if (isPop) return (
    <div className="project-visual project-screenshot pop-screenshot">
      <img src="/projects/people-of-play-directory.png" alt="People of Play membership directory website"/>
      <span className="screenshot-label">Community membership directory</span>
    </div>
  )
  if (project.index === '04') return (
    <div className="project-visual project-screenshot management-screenshot">
      <img src="/projects/project-management-dashboard.png" alt="Project management tool showing team chat, tasks, reviews and time tracking"/>
      <span className="screenshot-label">Team project management dashboard</span>
    </div>
  )
  return (
    <div className={`project-visual ${project.accent}`}>
      <div className="browser-bar"><i/><i/><i/><span>harshpal.dev / work / {project.index}</span></div>
      <div className="mock-sidebar"><b>H.</b><i/><i/><i/><i/></div>
      <div className="mock-body">
        <span className="mock-label">{project.type}</span>
        <h3>{project.title.split(' ')[0]}<br/>{project.title.split(' ').slice(1).join(' ')}</h3>
        {isPop ? <div className="pop-preview"><div className="pop-banner">TOYS · GAMES · COMMUNITY</div><div className="pop-feed"><i/><span/><span/></div></div> : <div className="mock-chart"><i/><i/><i/><i/><i/><i/><i/></div>}
        <div className="mock-stats"><span>{isPop ? 'COMMUNITY' : 'LIVE DATA'} <b>{isPop ? 'Global' : '24.8K'}</b></span><span>{isPop ? 'PLATFORM' : 'SYNC RATE'} <b>{isPop ? 'Social + Store' : '99.9%'}</b></span></div>
      </div>
    </div>
  )
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: .001 })
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [contactSent, setContactSent] = useState(false)

  function ask(e) {
    e.preventDefault()
    const q = question.toLowerCase()
    let text = "Harshpal is a full-stack web developer with hands-on experience in Laravel, PHP, CodeIgniter, e-commerce and business applications."
    if (q.includes('php') || q.includes('laravel')) text = 'Harshpal has used PHP professionally since 2019, working with Laravel, CodeIgniter, Filament and MySQL on e-commerce, project-management, rewards and multi-vendor products.'
    else if (q.includes('payment')) text = 'He has implemented Razorpay, Stripe, Instamojo, PayPal and PayU Money, including secure checkout flows and cash-on-delivery systems.'
    else if (q.includes('ebay') || q.includes('api')) text = 'He built an eBay inventory system using Trading APIs and OAuth, with multi-store sync, bulk processing, listing filters and asynchronous Node.js/PHP workflows.'
    else if (q.includes('shopify')) text = 'He developed and managed the European Bronze Shopify store: catalog, checkout, inventory, shipping, performance, SEO and marketing apps.'
    else if (q.includes('contact') || q.includes('hire')) text = 'Harshpal is available for freelance and full-time opportunities. Email him at bhatiharsh321@gmail.com.'
    setAnswer(text)
  }

  return <main>
    <CustomCursor/>
    <FloatingDock/>
    <motion.div className="scroll-progress" style={{ scaleX: scrollProgress }}/>
    <section className="hero" id="top">
      <div className="hero-grid"/>
      <motion.div className="eyebrow" initial={{opacity:0}} animate={{opacity:1}}>Hello, I’m</motion.div>
      <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
        Harshpal <em>Singh Bhati</em>
      </motion.h1>
      <motion.h3 className="hero-role" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>Full-Stack Developer & Web Engineer</motion.h3>
      <div className="hero-bottom">
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}}>I craft dependable, scalable digital products. With 6+ years of experience across modern web technologies, I turn complex business ideas into elegant solutions people enjoy using.</motion.p>
        <motion.div className="hero-stats" initial="hidden" animate="show" variants={{hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.1,delayChildren:.35}}}}>
          {[[Award,'10+ Projects','Delivered'],[Users,'Real Users','Reached'],[Star,'Full Stack','Expertise'],[Code2,'6+ Years','Experience']].map(([Icon,title,sub])=><motion.span key={title} variants={{hidden:{opacity:0,y:22,scale:.96},show:{opacity:1,y:0,scale:1}}} whileHover={{y:-7,scale:1.025}}><Icon/><b>{title}</b><small>{sub}</small></motion.span>)}
        </motion.div>
        <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55}}>
          <a href="#work" className="button primary">View my work <ArrowDownRight size={18}/></a>
          <a href="#contact" className="button ghost">Contact me</a>
        </motion.div>
        <motion.div className="hero-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}><a href="https://github.com/harshpalsingh07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/harshpal-singh-bhati-45aa921b0/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:bhatiharsh321@gmail.com" aria-label="Email"><Mail/></a></motion.div>
      </div>
      <div className="hero-meta"><span>BASED IN<br/><b>INDORE, INDIA</b></span><span>EXPERIENCE<br/><b>6+ YEARS</b></span><span className="scroll">SCROLL TO EXPLORE <ArrowDownRight size={15}/></span></div>
    </section>

    <section className="section about" id="about">
      <Reveal className="section-kicker"><span>01 / ABOUT</span></Reveal>
      <div className="about-layout">
        <Reveal><h2>Code is the tool.<br/><em>Problem-solving</em><br/>is the craft.</h2></Reveal>
        <Reveal className="about-copy" delay={.15}>
          <p className="lead">I’m Harshpal Singh Bhati, a web developer focused on building useful digital systems for real businesses.</p>
          <p>Since 2019, I’ve worked across e-commerce, multi-vendor marketplaces, project management tools and API-led automation. I enjoy the space between a messy requirement and a product that feels simple.</p>
          <div className="quick-stats"><span><b>06+</b> Years building</span><span><b>10+</b> Product systems</span><span><b>05</b> Payment gateways</span></div>
        </Reveal>
      </div>
    </section>

    <section className="section skills" id="skills">
      <Reveal className="section-title-row"><div><span className="section-kicker">02 / EXPERTISE</span><h2>A practical stack for<br/>shipping <em>real products.</em></h2></div><Braces size={54}/></Reveal>
      <div className="skill-list">{skills.map((s, i) => {
        const Icon = s.icon
        return <Reveal className="skill-card" key={s.name} delay={(i % 4) * .06}>
          <article style={{ '--skill-accent': s.accent }}>
            <div className="skill-icon"><Icon aria-hidden="true"/><span>{s.mark}</span></div>
            <div className="skill-card-copy"><h3>{s.name}</h3><span className="skill-category">{s.category}</span><p>{s.description}</p></div>
            <span className="skill-watermark" aria-hidden="true">{s.mark}</span>
          </article>
        </Reveal>
      })}</div>
    </section>

    <section className="section work" id="work">
      <Reveal className="section-title-row"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Projects with<br/><em>purpose.</em></h2></div><p>A selection of platforms built to solve operational and customer problems.</p></Reveal>
      <div className="projects">{projects.map((p, i) => <Reveal className="project" key={p.title}>
        <ProjectVisual project={p}/>
        <div className="project-info">
          <span className="project-index">CASE STUDY / {p.index}</span><h3>{p.title}</h3><p className="problem">{p.problem}</p>
          <div className="case-grid"><div><small>MY ROLE</small><p>{p.role}</p></div><div><small>THE CHALLENGE</small><p>{p.challenge}</p></div></div>
          <div className="features">{p.features.map(f => <span key={f}><Check size={13}/>{f}</span>)}</div>
          <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
          {p.link && <a className="text-link" href={p.link} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={16}/></a>}
        </div>
      </Reveal>)}</div>
    </section>

    <section className="section capabilities">
      <Reveal><span className="section-kicker">04 / WHAT I BUILD</span><h2>From first endpoint<br/>to final <em>deployment.</em></h2></Reveal>
      <div className="cap-list">{capabilities.map((x,i)=><Reveal className="cap-item" key={x} delay={i*.04}><span>0{i+1}</span><h3>{x}</h3><ChevronRight/></Reveal>)}</div>
    </section>

    <section className="section journey" id="journey">
      <Reveal><span className="section-kicker">05 / JOURNEY</span><h2>Learning by<br/><em>building.</em></h2></Reveal>
      <div className="timeline">{journey.map((j,i)=><Reveal className="timeline-item" key={j[0]} delay={i*.08}><span className="year">{j[0]}</span><i/><div><small>{j[1]}</small><h3>{j[2]}</h3><p>{j[3]}</p></div></Reveal>)}</div>
      <Reveal className="path"><span>PHP</span><ChevronRight/><span>Laravel</span><ChevronRight/><span>JavaScript</span><ChevronRight/><span>React</span><ChevronRight/><span>Node.js</span><ChevronRight/><span>Next.js</span><ChevronRight/><span className="active">DevOps <small>LEARNING</small></span></Reveal>
    </section>

    <section className="section ask">
      <Reveal className="ask-box"><div><span className="ai-icon"><Sparkles/></span><span className="section-kicker">ASK ABOUT ME</span><h2>Curious about my<br/><em>experience?</em></h2><p>Ask a question. This assistant answers from my professional profile.</p></div>
      <form onSubmit={ask}><div className="input-wrap"><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="What PHP experience does Harshpal have?" aria-label="Ask about Harshpal"/><button aria-label="Send question"><Send size={19}/></button></div><div className={`answer ${answer ? 'visible':''}`}>{answer || 'Try asking about Laravel, payments, Shopify or eBay APIs.'}</div></form></Reveal>
    </section>

    <section className="contact" id="contact">
      <Reveal><span className="section-kicker">06 / CONTACT</span><h2>Have a project?<br/><em>Let’s make it real.</em></h2><a className="email" href="mailto:bhatiharsh321@gmail.com">bhatiharsh321@gmail.com <ArrowUpRight/></a></Reveal>
      <form className="contact-form" onSubmit={e => { e.preventDefault(); setContactSent(true) }}>
        <input required name="name" placeholder="YOUR NAME" aria-label="Your name"/><input required type="email" name="email" placeholder="EMAIL ADDRESS" aria-label="Email address"/>
        <textarea required name="message" placeholder="TELL ME ABOUT YOUR PROJECT" aria-label="Project details" rows="3"/>
        <button>{contactSent ? 'MESSAGE READY — EMAIL ME' : 'SEND ENQUIRY'} <ArrowUpRight size={17}/></button>
        {contactSent && <p className="form-note">Thanks! This demo has no server yet—please send your message to <a href="mailto:bhatiharsh321@gmail.com">bhatiharsh321@gmail.com</a>.</p>}
      </form>
      <div className="contact-bottom"><p>Available for freelance projects and full-time opportunities.</p><div><a href="mailto:bhatiharsh321@gmail.com" aria-label="Email"><Mail/></a><a href="https://www.linkedin.com/in/harshpal-singh-bhati-45aa921b0/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/harshpalsingh07" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a></div></div>
    </section>
    <footer><a className="logo" href="#top">H<span>.</span></a><span>© 2026 HARSH PAL SINGH BHATI</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
