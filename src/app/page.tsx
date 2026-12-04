import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  itemListServicesJsonLd,
  professionalServiceJsonLd,
  webPageJsonLd,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  homeGoals,
  homeServices,
  homeSolutions,
  homeReasons,
  homeProcess,
  homeFaqs,
} from "@/data/home-redesign";
import { RevealSection } from "@/components/sections/RevealSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { QuickEnquiryForm } from "@/components/forms/QuickEnquiryForm";
import { TechByHitSaturnHero } from "@/components/sections/TechByHitSaturnHero";
import { IndustryMarquee } from "@/components/sections/IndustryMarquee";
import { HomeServices3DShowcase } from "@/components/sections/HomeServices3DShowcase";
import { HomeTechFeaturesShowcase } from "@/components/sections/HomeTechFeaturesShowcase";
import { HomeVisualMotionReel } from "@/components/sections/HomeVisualMotionReel";
import { HomeWorkGallery } from "./HomeWorkGallery";
import styles from "./home-v2.module.css";

export const metadata = buildMetadata({
  title: "TechbyHIT | Everything Digital. One Powerful Partner.",
  description:
    "TechbyHIT builds websites, mobile apps, brands and digital solutions that help businesses move forward.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className={styles.home}>
      <JsonLd data={professionalServiceJsonLd()} />
      <JsonLd
        data={webPageJsonLd({
          name: "TechbyHIT | Everything Digital. One Powerful Partner.",
          description:
            "TechbyHIT builds websites, mobile apps, brands and digital solutions that help businesses move forward.",
          path: "/",
        })}
      />
      <JsonLd data={itemListServicesJsonLd(homeServices)} />
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Websites · Mobile Apps · Branding · Growth</p>
          <h1 id="hero-heading">
            Everything Digital.
            <br />
            <em>One Powerful Partner.</em>
          </h1>
          <p className={styles.heroLead}>
            We create fast websites, friendly mobile apps, and digital marketing
            campaigns that help real customers discover, trust, and choose you.
          </p>
          <p className={styles.heroSub}>
            From your first idea to daily enquiries, our team handles design,
            launch, and ongoing support smoothly.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} href="#services">
              Explore Our Services <span aria-hidden="true"> →</span>
            </Link>
            <Link className={styles.secondaryButton} href="/contact">
              Let&apos;s Talk
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <TechByHitSaturnHero />
        </div>
        <div className={styles.heroStrip} aria-label="Core capabilities ticker">
          <div className={styles.heroStripTrack}>
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className={styles.heroStripGroup}
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                <span>Website Development</span>
                <i />
                <span>App Development</span>
                <i />
                <span>SEO &amp; Organic Growth</span>
                <i />
                <span>Digital Marketing</span>
                <i />
                <span>Branding &amp; Graphic Design</span>
                <i />
                <span>UI/UX Design</span>
                <i />
                <span>E-Commerce Solutions</span>
                <i />
                <span>AI &amp; Automation</span>
                <i />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="services"
        className={styles.section}
        aria-labelledby="services-heading"
      >
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Our Services · End-to-End Digital Solutions</p>
            <h2 id="services-heading">
              Built for Your Business.
              <br />
              <em>Designed for Growth.</em>
            </h2>
          </div>
          <p>
            Discover a complete range of digital services that help you establish your
            presence, attract customers and grow your business.
          </p>
        </RevealSection>

        <HomeServices3DShowcase />
      </section>

      <section
        id="tech-features"
        className={styles.section}
        aria-labelledby="tech-features-heading"
      >
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Built to Perform Every Day</p>
            <h2 id="tech-features-heading">
              Fast, Secure &amp;
              <br />
              <em>Built for Growth.</em>
            </h2>
          </div>
          <p>
            Every website, app, and online store we deliver loads smoothly on mobile
            data, keeps data safe, and makes it easy for customers to contact or buy from you.
          </p>
        </RevealSection>

        <HomeTechFeaturesShowcase />
      </section>

      <section
        className={styles.section + " " + styles.visualReelBand}
        aria-labelledby="marketing-visuals-heading"
      >
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Digital Marketing &amp; Creative Motion</p>
            <h2 id="marketing-visuals-heading">
              Real Campaigns.
              <br />
              <em>Studio Craft in Motion.</em>
            </h2>
          </div>
          <p>
            Explore how performance analytics, content creation, branding, and product
            design move together to grow modern businesses across mobile and desktop.
          </p>
        </RevealSection>
        <HomeVisualMotionReel />
      </section>

      <section
        className={styles.section + " " + styles.goals}
        aria-labelledby="goals-heading"
      >
        <div className={styles.goalsLayout}>
          <RevealSection className={styles.goalsIntro}>
            <p className={styles.kicker}>Let&apos;s Find Your Solution</p>
            <h2 id="goals-heading">
              What Would You Like to <em>Achieve?</em>
            </h2>
            <p className={styles.goalsSub}>
              You bring the ambition. We help you find the right way forward.
            </p>
          </RevealSection>

          <div className={styles.goalLedger}>
            {homeGoals.map((goal, idx) => (
              <Link href={goal.href} className={styles.goalRow} key={goal.title}>
                <span className={styles.goalNum}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className={styles.goalBody}>
                  <h3>{goal.title}</h3>
                  <p>{goal.copy}</p>
                </div>
                <span className={styles.goalArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="solutions-heading">
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>More Than Individual Services</p>
            <h2 id="solutions-heading">
              Wherever You Are,
              <br />
              <em>We&apos;ll Help You Move Forward.</em>
            </h2>
          </div>
        </RevealSection>
        <div className={styles.solutionsGrid}>
          {homeSolutions.map((solution, index) => (
            <Link
              href={solution.href}
              className={styles.solutionCard}
              key={solution.title}
            >
              <span>0{index + 1} / BUSINESS STAGE</span>
              <h3>{solution.title}</h3>
              <p>{solution.copy}</p>
              <small>{solution.includes}</small>
              <b>
                {solution.title}
                <span aria-hidden="true">↗</span>
              </b>
            </Link>
          ))}
        </div>
      </section>

      <section
        className={styles.section + " " + styles.workSection}
        aria-labelledby="work-heading"
      >
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Our Portfolio</p>
            <h2 id="work-heading">
              Selected Digital <em>Work &amp; Concepts.</em>
            </h2>
          </div>
          <p>
            Inspect authentic agency builds and industry concept demonstrations across
            websites, online stores, corporate platforms, and patient care.
          </p>
        </RevealSection>
        <HomeWorkGallery />
        <Link className={styles.inlineLink} href="/work">
          View Our Work <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="industries-heading">
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Solutions for Every Business</p>
            <h2 id="industries-heading">
              Different Industries.
              <br />
              <em>Different Ambitions.</em>
            </h2>
          </div>
          <p>
            Every business is unique. We shape solutions around your industry, customers
            and goals.
          </p>
        </RevealSection>
        <IndustryMarquee />
        <Link className={styles.inlineLink} href="/industries">
          Find Your Industry Solution <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section
        className={styles.section + " " + styles.reasons}
        aria-labelledby="reasons-heading"
      >
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Built Around Your Success</p>
            <h2 id="reasons-heading">
              More Than a Service Provider.
              <br />
              <em>Your Digital Growth Partner.</em>
            </h2>
          </div>
        </RevealSection>
        <div className={styles.reasonGrid}>
          {homeReasons.map(([title, copy], index) => (
            <div className={styles.reason} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="process-heading">
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>From Idea to Reality</p>
            <h2 id="process-heading">
              Making Great Things
              <br />
              <em>Happen Together.</em>
            </h2>
          </div>
        </RevealSection>
        <div className={styles.processGrid}>
          {homeProcess.map(([title, copy], index) => (
            <div className={styles.processStep} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <RevealSection className={styles.aboutContent}>
            <p className={styles.kicker}>Good Ideas Deserve Great Solutions</p>
            <h2 id="about-heading">
              We Create <em>With Purpose.</em>
            </h2>
            <p>
              We believe every business deserves the opportunity to stand out, connect
              with customers and grow. Our purpose is to bring creativity, digital
              experiences and practical business solutions together.
            </p>
            <p>
              Whether you&apos;re starting something new or taking your business to the
              next level, we&apos;re here to help.
            </p>
            <Link className={styles.lightButton} href="/about">
              Get to Know Us
            </Link>
          </RevealSection>

          <div className={styles.aboutMediaFrame}>
            <div className={styles.aboutPhotoWrap}>
              <Image
                src="/images/team-consulting.webp"
                alt="TechbyHIT team reviewing digital strategy and project plans together"
                fill
                loading="eager"
                sizes="(max-width: 900px) 92vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section} aria-labelledby="faq-heading">
        <RevealSection className={styles.sectionTop}>
          <div>
            <p className={styles.kicker}>Frequently Asked Questions</p>
            <h2 id="faq-heading">
              Good Questions.
              <br />
              <em>Clear Answers.</em>
            </h2>
          </div>
        </RevealSection>
        <div className={styles.faqWrap}>
          <FaqAccordion items={[...homeFaqs]} />
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="final-heading">
        <RevealSection className={styles.finalGrid}>
          <div className={styles.finalLeft}>
            <p className={styles.kicker}>Your Next Big Opportunity Starts Here</p>
            <h2 id="final-heading">
              Have an Idea?
              <br />
              <em>Let&apos;s Make It Happen.</em>
            </h2>
          </div>
          <div className={styles.finalRight}>
            <p>
              A new website. A powerful mobile app. A memorable brand. A growing
              business. Whatever you have in mind, let&apos;s create something meaningful
              together.
            </p>
            <div className={styles.actions}>
              <Link className={styles.lightButton} href="#enquiry">
                Start Your Project
              </Link>
              <a
                className={styles.outlineButton}
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat With Us
              </a>
            </div>
            <small>
              Not sure where to begin? Let&apos;s explore the possibilities together.
            </small>
          </div>
        </RevealSection>
      </section>

      <section
        id="enquiry"
        className={styles.section + " " + styles.contactSection}
        aria-labelledby="contact-heading"
      >
        <RevealSection className={styles.contactIntro}>
          <p className={styles.kicker}>Start Here</p>
          <h2 id="contact-heading">
            Tell Us About
            <br />
            <em>Your Project.</em>
          </h2>
          <p>Share a few details. We&apos;ll help you find a practical next step.</p>
          <div className={styles.contactDetail}>
            <span>Email us directly</span>
            <a href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a>
          </div>
        </RevealSection>
        <div className={styles.formShell}>
          <QuickEnquiryForm />
        </div>
      </section>
    </div>
  );
}
