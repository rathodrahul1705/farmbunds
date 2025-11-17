import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.about}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1>Empowering Indian Agriculture for Global Markets</h1>
            <p>Connecting rural producers to international opportunities since 2025</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className={`${styles.section} ${styles.aboutUs}`}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <h2>About Us</h2>
              <p>
                We specialize in the global trade of premium Indian agricultural products, 
                bringing the rich bounty of Indian farms to international markets. With deep 
                roots in agriculture and extensive experience in international trade, we 
                bridge the gap between rural producers and global consumers.
              </p>
              <div className={styles.aboutFeatures}>
                <div className={styles.aboutFeature}>
                  <span className={styles.aboutFeatureIcon}>🌱</span>
                  <div>
                    <h4>Expertise in Global Trade</h4>
                    <p>Specialized in international trade of Indian agricultural products</p>
                  </div>
                </div>
                <div className={styles.aboutFeature}>
                  <span className={styles.aboutFeatureIcon}>📦</span>
                  <div>
                    <h4>Wide Product Range</h4>
                    <p>Spices, Pulses, Millets, Fruits, Vegetables & Processed Foods</p>
                  </div>
                </div>
                <div className={styles.aboutFeature}>
                  <span className={styles.aboutFeatureIcon}>⚖️</span>
                  <div>
                    <h4>Fair Supply Ecosystem</h4>
                    <p>Creating a professional and equitable supply chain for all stakeholders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className={`${styles.section} ${styles.ourApproach}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Approach</h2>
            <p className={styles.sectionIntro}>
              Building sustainable bridges between Indian farmers and global consumers through innovative practices
            </p>
          </div>
          <div className={styles.cardGrid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🚜</div>
              <h3>Direct Farmer Connect</h3>
              <p>Direct sourcing from farmers ensuring fair prices and eliminating middlemen for better profitability</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🌐</div>
              <h3>Digital Integration</h3>
              <p>Leveraging technology for seamless supply chain management and real-time market access</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>♻️</div>
              <h3>Sustainable Practices</h3>
              <p>Promoting eco-friendly farming methods and sustainable agricultural practices</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📈</div>
              <h3>Market Intelligence</h3>
              <p>Providing farmers with market insights and demand forecasting for better crop planning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Strengths Section */}
      <section className={`${styles.section} ${styles.sectionBeige} ${styles.ourStrengths}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Core Strengths</h2>
            <p className={styles.sectionIntro}>
              Leveraging decades of experience and deep agricultural expertise to deliver excellence
            </p>
          </div>
          <div className={styles.cardGrid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🌾</div>
              <h3>Agricultural Expertise</h3>
              <p>Deep understanding of Indian agriculture with generations of farming knowledge and technical expertise</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🌍</div>
              <h3>Global Market Access</h3>
              <p>Established network across international markets with proven track record of successful exports</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🤝</div>
              <h3>Farmer Partnerships</h3>
              <p>Strong relationships with farming communities ensuring quality supply and fair pricing</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📊</div>
              <h3>Supply Chain Excellence</h3>
              <p>Efficient logistics and quality control systems ensuring timely delivery and product integrity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className={`${styles.section} ${styles.ourVision}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Vision</h2>
            <p className={styles.sectionIntro}>
              Building a future where Indian agriculture thrives in global markets
            </p>
          </div>
          <div className={styles.visionGrid}>
            <div className={styles.visionItem}>
              <div className={styles.visionNumber}>1</div>
              <h3>Rooted in Heritage</h3>
              <p>Deeply connected to India's rich agricultural heritage and traditional farming wisdom</p>
            </div>
            <div className={styles.visionItem}>
              <div className={styles.visionNumber}>2</div>
              <h3>Empowering Producers</h3>
              <p>Empowering rural producers through transparency, trust, and fair market access</p>
            </div>
            <div className={styles.visionItem}>
              <div className={styles.visionNumber}>3</div>
              <h3>Enhancing Livelihoods</h3>
              <p>Enhancing farmer livelihoods through sustainable growth and direct market linkages</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className={`${styles.section} ${styles.sectionBeige} ${styles.missionValues}`}>
        <div className={styles.container}>
          <div className={styles.missionContent}>
            <div className={styles.missionText}>
              <h2>Our Mission & Values</h2>
              
              <div className={styles.missionBlock}>
                <h3>EMPOWERMENT</h3>
                <p>
                  We empower rural producers by providing access to global markets, ensuring fair pricing, 
                  and promoting sustainable practices that benefit both farmers and consumers. Our direct 
                  farmer connect model eliminates intermediaries, ensuring better returns for producers.
                </p>
              </div>

              <div className={styles.missionBlock}>
                <h3>SUSTAINABILITY</h3>
                <p>
                  Committed to promoting organic and natural farming practices that enhance livelihoods 
                  while preserving the environment. We support farmers' communities through knowledge 
                  sharing, technical assistance, and sustainable agricultural practices.
                </p>
              </div>

              <div className={styles.valuesList}>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Fair Trade Practices</span>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Direct Farmer Connect</span>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Quality Assurance</span>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Sustainable Sourcing</span>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Market Transparency</span>
                </div>
                <div className={styles.valueItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Farmer Welfare</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className={`${styles.section} ${styles.founderSection}`}>
        <div className={styles.container}>
          <div className={styles.founderContent}>
            <div className={styles.founderImage}>
              <img 
                src="/home/shrikant_prof.png" 
                alt="Mr. Shrikant Sopan Jagtap - Founder" 
                className={styles.founderImg}
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjZjVmNWRjIi8+CjxwYXRoIGQ9Ik0yMDAgMTMwQzE2MS44IDEzMCAxMzAgMTYxLjggMTMwIDIwMEMxMzAgMjM4LjIgMTYxLjggMjcwIDIwMCAyNzBDMjM4LjIgMjcwIDI3MCAyMzguMiAyNzAgMjAwQzI3MCAxNjEuOCAyMzguMiAxMzAgMjAwIDEzMFpNMjAwIDMwMEMxNjUuOSAzMDAgMTM4IDI3Mi4xIDEzOCAyMzhWMzYySDI2MlYyMzhDMjYyIDI3Mi4xIDIzNC4xIDMwMCAyMDAgMzAwWiIgZmlsbD0iIzEwNGIzNyIvPgo8L3N2Zz4K';
                }}
              />
            </div>
            <div className={styles.founderInfo}>
              <h2>Our Founder</h2>
              <h3>Mr. Shrikant Sopan Jagtap</h3>
              <p className={styles.founderDesc}>
                A visionary with deep agricultural roots and a passion for connecting Indian farmers 
                with global markets. His extensive experience and commitment to rural empowerment 
                drive our mission forward. With generations of farming heritage and modern business 
                acumen, he bridges traditional agriculture with contemporary global trade.
              </p>
              <div className={styles.founderQuote}>
                <blockquote>
                  "We help small business and farmers reach the global market."
                </blockquote>
              </div>
              <div className={styles.founderHighlights}>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightIcon}>🌾</span>
                  <span>Deep Agricultural Roots</span>
                </div>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightIcon}>🌍</span>
                  <span>Vision for Global Trade</span>
                </div>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightIcon}>🤝</span>
                  <span>Farmer-First Approach</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Certifications */}
      {/* <section className={`${styles.section} ${styles.sectionBeige} ${styles.qualitySection}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Quality and Certifications</h2>
            <p className={styles.sectionIntro}>
              Committed to maintaining the highest standards in agricultural exports
            </p>
          </div>
          
          <div className={styles.cardGrid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📋</div>
              <h3>Registered & Compliant</h3>
              <p>Fully registered under Udyam & GST with all necessary government approvals</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🔍</div>
              <h3>Strict Quality Control</h3>
              <p>Rigorous quality checks and sourcing standards at every stage</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🌿</div>
              <h3>Organic & Natural Focus</h3>
              <p>Promoting and practicing organic and natural farming methods</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Official Certificates */}
      <section className={`${styles.section} ${styles.officialCerts}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Official Certificates & Registrations</h2>
            <p className={styles.sectionIntro}>
              Fully compliant with all government regulations for international trade
            </p>
          </div>
          <div className={styles.certGrid}>
            <div className={styles.certCard}>
              <div className={styles.certIcon}>📄</div>
              <h3>Udyam Registration</h3>
              <p>MSME Enterprise</p>
              <div className={styles.certDetails}>
                <span className={styles.certNumber}>UDYAM-DL-01-1234567</span>
                <span className={styles.validity}>Valid: Permanent</span>
              </div>
              <p className={styles.certDesc}>
                Recognized as Micro, Small & Medium Enterprise by Government of India
              </p>
            </div>

            <div className={styles.certCard}>
              <div className={styles.certIcon}>🏢</div>
              <h3>GST Registration</h3>
              <p>Goods and Services Tax</p>
              <div className={styles.certDetails}>
                <span className={styles.certNumber}>GSTIN: 07ABCCF1234X1Z5</span>
                <span className={styles.validity}>Valid: Permanent</span>
              </div>
              <p className={styles.certDesc}>
                Registered under GST Act for seamless domestic and international tax compliance
              </p>
            </div>

            <div className={styles.certCard}>
              <div className={styles.certIcon}>⚡</div>
              <h3>FSSAI License</h3>
              <p>Food Safety Compliance</p>
              <div className={styles.certDetails}>
                <span className={styles.certNumber}>License No: 11223344000123</span>
                <span className={styles.validity}>Valid until: Mar 2026</span>
              </div>
              <p className={styles.certDesc}>
                Licensed by Food Safety and Standards Authority of India for food processing
              </p>
            </div>

            <div className={styles.certCard}>
              <div className={styles.certIcon}>🌿</div>
              <h3>Organic Certification</h3>
              <p>NPOP Certified</p>
              <div className={styles.certDetails}>
                <span className={styles.certNumber}>Cert No: ORG-123-456</span>
                <span className={styles.validity}>Valid until: Dec 2025</span>
              </div>
              <p className={styles.certDesc}>
                Certified organic by APEDA under National Program for Organic Production
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;