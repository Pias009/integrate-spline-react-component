export function downloadPortfolio() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PIAS — Company Portfolio</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; background: #000; color: #e5e5e5; line-height: 1.7; }

    .page { max-width: 800px; margin: 0 auto; padding: 60px 40px; }

    /* Header */
    .header { text-align: center; padding-bottom: 60px; border-bottom: 1px solid rgba(255,255,255,0.06); margin-bottom: 60px; }
    .logo { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; border-radius: 20px; background: linear-gradient(135deg, #7c3aed, #4f46e5); margin-bottom: 28px; font-size: 32px; font-weight: 800; color: white; }
    .header h1 { font-size: 48px; font-weight: 800; letter-spacing: -1px; background: linear-gradient(to bottom, #fff, #a3a3a3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 12px; }
    .header p { font-size: 18px; color: #737373; max-width: 500px; margin: 0 auto; }
    .tagline { display: inline-block; margin-top: 20px; padding: 8px 20px; border-radius: 999px; background: rgba(124,58,237,0.1); border: 1px solid rgba(124,58,237,0.2); color: #a78bfa; font-size: 14px; font-weight: 500; }

    /* Sections */
    .section { margin-bottom: 60px; }
    .section-title { font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #7c3aed; margin-bottom: 10px; }
    .section-heading { font-size: 28px; font-weight: 700; color: #fff; margin-bottom: 20px; }
    .section p { color: #a3a3a3; font-size: 16px; }

    /* Stats Grid */
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 30px; }
    .stat { padding: 24px 16px; border-radius: 16px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); text-align: center; }
    .stat-value { font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #a78bfa, #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .stat-label { font-size: 13px; color: #737373; margin-top: 4px; }

    /* Services */
    .services { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 30px; }
    .service { padding: 24px; border-radius: 16px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); }
    .service h4 { font-size: 17px; font-weight: 600; color: #fff; margin-bottom: 8px; }
    .service p { font-size: 14px; color: #737373; line-height: 1.6; }

    /* Tech */
    .tech-grid { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
    .tech-tag { padding: 8px 18px; border-radius: 12px; font-size: 14px; color: #d4d4d4; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); }

    /* Contact */
    .contact-info { margin-top: 20px; }
    .contact-row { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.04); }
    .contact-label { font-size: 13px; color: #737373; min-width: 80px; }
    .contact-value { font-size: 16px; color: #e5e5e5; }

    /* Footer */
    .footer { text-align: center; padding-top: 40px; border-top: 1px solid rgba(255,255,255,0.06); margin-top: 40px; }
    .footer p { font-size: 14px; color: #525252; }
    .footer .heart { color: #f43f5e; }

    @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
    @media (max-width: 600px) {
      .stats { grid-template-columns: repeat(2, 1fr); }
      .services { grid-template-columns: 1fr; }
      .header h1 { font-size: 36px; }
      .page { padding: 40px 20px; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div class="logo">P</div>
      <h1>PIAS</h1>
      <p>Next-Gen Software Development Company</p>
      <span class="tagline">Designed &amp; Developed by PIAS</span>
    </div>

    <div class="section">
      <div class="section-title">About Us</div>
      <div class="section-heading">Who We Are</div>
      <p>PIAS is a cutting-edge software development company specializing in creating transformative digital experiences. We combine innovative design with robust engineering to deliver solutions that drive business growth.</p>
      <p style="margin-top:16px;">Our mission is to empower businesses with innovative technology solutions that simplify complexity and unlock new possibilities for growth and success.</p>

      <div class="stats">
        <div class="stat"><div class="stat-value">50+</div><div class="stat-label">Projects Delivered</div></div>
        <div class="stat"><div class="stat-value">30+</div><div class="stat-label">Happy Clients</div></div>
        <div class="stat"><div class="stat-value">5+</div><div class="stat-label">Years Experience</div></div>
        <div class="stat"><div class="stat-value">99%</div><div class="stat-label">Satisfaction</div></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Services</div>
      <div class="section-heading">What We Do</div>
      <div class="services">
        <div class="service"><h4>Web Development</h4><p>Custom web applications built with modern frameworks, optimized for performance and scalability.</p></div>
        <div class="service"><h4>Mobile Development</h4><p>Native and cross-platform mobile apps that deliver seamless user experiences on any device.</p></div>
        <div class="service"><h4>UI/UX Design</h4><p>Intuitive, user-centered designs that elevate your brand and delight users at every touchpoint.</p></div>
        <div class="service"><h4>Cloud Solutions</h4><p>Scalable cloud architecture and migration services for modern infrastructure needs.</p></div>
        <div class="service"><h4>AI &amp; Machine Learning</h4><p>Intelligent solutions powered by cutting-edge AI/ML to automate and optimize workflows.</p></div>
        <div class="service"><h4>DevOps &amp; Security</h4><p>Robust CI/CD pipelines and security-first practices to keep your applications safe.</p></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Tech Stack</div>
      <div class="section-heading">Our Arsenal</div>
      <p><strong style="color:#fff">Frontend:</strong></p>
      <div class="tech-grid">
        <span class="tech-tag">React</span><span class="tech-tag">Next.js</span><span class="tech-tag">TypeScript</span><span class="tech-tag">Tailwind CSS</span><span class="tech-tag">Vue.js</span><span class="tech-tag">Angular</span>
      </div>
      <p style="margin-top:20px;"><strong style="color:#fff">Backend:</strong></p>
      <div class="tech-grid">
        <span class="tech-tag">Node.js</span><span class="tech-tag">Python</span><span class="tech-tag">Go</span><span class="tech-tag">Java</span><span class="tech-tag">GraphQL</span><span class="tech-tag">REST APIs</span>
      </div>
      <p style="margin-top:20px;"><strong style="color:#fff">Cloud &amp; DevOps:</strong></p>
      <div class="tech-grid">
        <span class="tech-tag">AWS</span><span class="tech-tag">Docker</span><span class="tech-tag">Kubernetes</span><span class="tech-tag">CI/CD</span><span class="tech-tag">Terraform</span>
      </div>
      <p style="margin-top:20px;"><strong style="color:#fff">Database:</strong></p>
      <div class="tech-grid">
        <span class="tech-tag">PostgreSQL</span><span class="tech-tag">MongoDB</span><span class="tech-tag">Redis</span><span class="tech-tag">Elasticsearch</span><span class="tech-tag">Supabase</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Contact</div>
      <div class="section-heading">Get in Touch</div>
      <div class="contact-info">
        <div class="contact-row"><span class="contact-label">Email</span><span class="contact-value">hello@pias.dev</span></div>
        <div class="contact-row"><span class="contact-label">Phone</span><span class="contact-value">+1 (555) 123-4567</span></div>
        <div class="contact-row"><span class="contact-label">Location</span><span class="contact-value">San Francisco, CA</span></div>
      </div>
    </div>

    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} PIAS &mdash; Designed &amp; Developed with <span class="heart">&hearts;</span> by PIAS. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'PIAS-Portfolio.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
