import "./App.css";

const links = {
  github: "https://github.com/Nikhil-Suryawanshi07",
  linkedin: "https://www.linkedin.com/in/nikhil-suryawanshi6066/",
  email: "mailto:nikhilcsuryawanshi@gmail.com",
  phone: "tel:+919284926118",
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
  photo: `${import.meta.env.BASE_URL}profile.webp`
};

const skillGroups = [
  { title: "Cloud & Infrastructure", items: ["AWS", "EC2", "VPC", "IAM", "S3", "RDS", "CloudFront", "Route 53", "ALB", "Auto Scaling"] },
  { title: "Containers & Orchestration", items: ["Docker", "Kubernetes", "Amazon EKS", "Helm"] },
  { title: "DevOps & Automation", items: ["Terraform", "CloudFormation", "Jenkins", "Git", "GitHub", "SonarQube", "CI/CD"] },
  { title: "Monitoring & Systems", items: ["CloudWatch", "Datadog", "Linux", "Bash", "Shell", "Nginx"] }
];

const projects = [
  {
    category: "Cloud architecture & orchestration",
    title: "Medical ERP – 3-Tier Cloud Deployment",
    description: "Designed a multi-AZ, production-style AWS architecture for three microservices. Containerized the frontend and backend, deployed workloads on Amazon EKS, integrated MongoDB Atlas and configured secure HTTPS, autoscaling and rolling updates.",
    tools: ["AWS", "Terraform", "Docker", "EKS", "ALB", "MongoDB Atlas"],
    illustration: ["Web / ALB", "EKS services", "MongoDB Atlas"],
    type: "stack"
  },
  {
    category: "Infrastructure as code",
    title: "Static Website Hosting on AWS",
    description: "Automated provisioning of S3, CloudFront, Route 53 and ACM with Terraform. Configured secure HTTPS and validated DNS resolution, certificates and content delivery.",
    tools: ["S3", "CloudFront", "Route 53", "ACM", "Terraform"],
    illustration: ["Route 53", "CloudFront", "S3 bucket"],
    type: "network"
  },
  {
    category: "Continuous delivery",
    title: "Automated Java CI/CD Pipeline",
    description: "Built a Java application pipeline with Jenkins and Maven, ran automated tests and SonarQube analysis, and built and pushed versioned Docker images to Amazon ECR.",
    tools: ["Jenkins", "Maven", "SonarQube", "Docker", "ECR"],
    illustration: ["GitHub", "Jenkins build", "Amazon ECR"],
    type: "pipeline"
  }
];

const experience = [
  "Provisioned AWS infrastructure using Terraform, including EC2, VPC, IAM, S3, RDS, ALB, ASG, Route 53 and CloudWatch.",
  "Configured secure networking, public and private subnets, route tables, NAT and Internet gateways, and security groups.",
  "Built Docker images and deployed containerized applications using Kubernetes and Amazon EKS.",
  "Implemented and maintained Jenkins CI/CD pipelines with GitHub and SonarQube code analysis.",
  "Monitored AWS resources and application workloads using CloudWatch and Datadog.",
  "Troubleshot Linux, CI/CD and Kubernetes deployment issues using logs, kubectl and pipeline output."
];

function ExternalLink({ href, children, className = "" }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-illustration" aria-hidden="true">
        {project.illustration.map((step, index) => (
          <div className="architecture-item" key={step}>
            {index > 0 && <span className="architecture-arrow">→</span>}
            <span className="architecture-node">{step}</span>
          </div>
        ))}
      </div>
      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="muted">{project.description}</p>
        <div className="tags">
          {project.tools.map(tool => <span key={tool}>{tool}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <header className="header">
        <nav className="navbar" aria-label="Main navigation">
          <a className="logo" href="#home" aria-label="Home">NS<span>.</span></a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-resume" href={links.resume} download="Nikhil_DevOps_Resume.pdf">Resume <span aria-hidden="true">↓</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability"><span className="status-dot"></span> Open to DevOps & Cloud opportunities</div>
            <p className="intro">Hello, I'm</p>
            <h1>Nikhil<br className="desktop-break" /> Suryawanshi<span className="accent">.</span></h1>
            <h2>DevOps & Cloud Engineer</h2>
            <p className="hero-description">
              I build cloud infrastructure, automate deployments and work with containers,
              Kubernetes and CI/CD to deliver reliable applications.
            </p>
            <div className="buttons">
              <a href="#projects" className="btn primary">Explore Projects <span aria-hidden="true">→</span></a>
              <a href={links.resume} className="btn secondary" download="Nikhil_DevOps_Resume.pdf">Download Resume <span aria-hidden="true">↓</span></a>
            </div>
            <div className="social-links">
              <ExternalLink href={links.github}>GitHub ↗</ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn ↗</ExternalLink>
              <a href={links.email}>Email ↗</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-card">
              <img src={links.photo} alt="Portrait of Nikhil Suryawanshi" className="profile-photo" width="120" height="120" />
              <div>
                <p className="profile-name">Nikhil Suryawanshi</p>
                <p className="profile-role">Cloud & DevOps Engineer</p>
                <p className="profile-location">Nagpur, Maharashtra, India</p>
              </div>
            </div>
            <div className="terminal">
              <div className="terminal-header">
                <span></span><span></span><span></span>
                <small>devops@portfolio:~</small>
              </div>
              <div className="terminal-body">
                <p><span className="prompt">$</span> whoami</p>
                <p className="output">Nikhil Suryawanshi</p>
                <p><span className="prompt">$</span> cat skills.txt</p>
                <p className="output">AWS · Terraform · Linux<br />Docker · Kubernetes · Jenkins</p>
                <p><span className="prompt">$</span> echo $FOCUS</p>
                <p className="output">Cloud infrastructure & automation</p>
                <p><span className="prompt">$</span> <span className="cursor" aria-hidden="true"></span></p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <div className="about-layout">
            <p className="about-text">
              I'm a Computer Science Engineering professional with hands-on internship
              and project experience in AWS, infrastructure as code, Kubernetes and
              CI/CD automation. I enjoy designing scalable cloud environments, automating
              repetitive tasks and troubleshooting infrastructure and deployment challenges.
            </p>
            <div className="about-detail">
              <strong>DevOps Engineer Intern</strong>
              <span>Hisan Labs Pvt. Ltd., Pune</span>
              <strong>B.Tech · Computer Science & Engineering</strong>
              <span>2023–2026 · Nagpur</span>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {skillGroups.map(group => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map(skill => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <h2 className="section-title">Experience</h2>
          <article className="experience-card">
            <div className="experience-heading">
              <div>
                <h3>DevOps Engineer Intern</h3>
                <p className="company">Hisan Labs Pvt. Ltd. · Pune</p>
              </div>
              <span className="role-tag">Internship</span>
            </div>
            <ul>{experience.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <h2 className="section-title">Featured Projects</h2>
            <ExternalLink href={links.github}>View GitHub ↗</ExternalLink>
          </div>
          <div className="project-grid">
            {projects.map(project => <ProjectCard key={project.title} project={project} />)}
          </div>
        </section>

        <section id="education" className="section">
          <h2 className="section-title">Education</h2>
          <div className="education-grid">
            <article className="education-card">
              <p className="education-date">2023 – 2026</p>
              <h3>B.Tech – Computer Science & Engineering</h3>
              <p>Wainganga College of Engineering & Management, Nagpur</p>
            </article>
            <article className="education-card">
              <h3>Diploma – Computer Science & Engineering</h3>
              <p>Government Polytechnic, Gondia</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-card">
            <h2>Let's Connect</h2>
            <p>I'm open to DevOps, Cloud Engineer and CloudOps opportunities.</p>
            <div className="contact-information">
              <a className="contact-email" href={links.email}>nikhilcsuryawanshi@gmail.com</a>
              <a className="contact-phone" href={links.phone}>+91 92849 26118</a>
            </div>
            <div className="buttons contact-buttons">
              <a href={links.email} className="btn primary">Email Me</a>
              <a href={links.phone} className="btn secondary">Call Me</a>
              <ExternalLink href={links.linkedin} className="btn secondary">LinkedIn ↗</ExternalLink>
              <ExternalLink href={links.github} className="btn secondary">GitHub ↗</ExternalLink>
              <a href={links.resume} className="btn secondary" download="Nikhil_DevOps_Resume.pdf">Resume ↓</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Nikhil Suryawanshi</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
