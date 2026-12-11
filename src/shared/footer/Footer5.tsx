import { PROFILE } from "@/data/profile";
import { CtaButton } from "@/shared/sections/index-5/parts";

// Footer 5 - Contact section and footer for the personal portfolio

export default function Footer5() {
  return (
    <footer id="contact" className="container-2200 bg-neutral-50">
      <div className="pt-100 bg-neutral-0 rounded-5 mx-lg-3 mx-2 p-relative fix">
        <div className="container">
          <div className="row gy-5 gx-lg-5 align-items-end">
            <div className="col-lg-7">
              <span className="category-tag mb-20">
                <span className="dot" />
                {PROFILE.availability}
              </span>
              <h2 className="mb-20">Hiring for an AI team? Let&apos;s talk.</h2>
              <p className="fz-font-lg neutral-500 mb-30">
                Email is the quickest way to reach me. I&apos;m happy to walk you through any project on this page.
              </p>
              <CtaButton href={`mailto:${PROFILE.email}`}>Email Me</CtaButton>
            </div>
            <div className="col-lg-4 ms-auto">
              <ul className="pf-contact">
                <li><span>Email</span><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
                <li><span>Phone</span><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></li>
                <li><span>LinkedIn</span><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">in/muaznadeem</a></li>
                <li><span>GitHub</span><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">muaz-nadeem</a></li>
                <li><span>CV</span><a href={PROFILE.cv} target="_blank" rel="noopener noreferrer">View PDF</a></li>
              </ul>
            </div>
          </div>

          <div className="pf-signoff" aria-hidden="true">
            I&apos;m <img src={PROFILE.portrait} alt="" width={1064} height={1598} loading="lazy" /> {PROFILE.firstName}
          </div>
        </div>
      </div>
      <p className="text-center neutral-500 mb-0 py-4">© 2026 {PROFILE.name}</p>
    </footer>
  );
}
