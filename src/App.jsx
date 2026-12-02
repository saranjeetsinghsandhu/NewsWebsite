import { useEffect, useRef } from 'react'
import './App.css'

function ExternalAd({ src, containerId, async = false, fetchPriority }) {
  const adRef = useRef(null)

  useEffect(() => {
    const adElement = adRef.current
    if (!adElement || adElement.querySelector(`script[data-ad-src="${src}"]`)) {
      return
    }

    const script = document.createElement('script')
    script.src = src
    script.async = async
    script.dataset.adSrc = src
    script.setAttribute('data-cfasync', 'false')
    if (fetchPriority) {
      script.setAttribute('fetchpriority', fetchPriority)
    }
    adElement.appendChild(script)
  }, [async, fetchPriority, src])

  return (
    <div className="ad-creative" ref={adRef}>
      {containerId && <div id={containerId} />}
    </div>
  )
}

function AdSpace({ position, children }) {
  return (
    <aside className={`ad-space ad-${position}`}>
      <span>ADVERTISEMENT</span>
      {children || (
        <div className="ad-placeholder">
          <span>Ad Space</span>
          <small>Reserved for future ads</small>
        </div>
      )}
    </aside>
  )
}

function LeftRailAd() {
  const adRef = useRef(null)

  useEffect(() => {
    const adElement = adRef.current
    const src = 'https://bicea.org/22/81522b43b62cda0dc32684847e4baeef'
    if (!adElement || adElement.querySelector(`script[data-ad-src="${src}"]`)) {
      return
    }

    window.atOptions = {
      key: '81522b43b62cda0dc32684847e4baeef',
      format: 'iframe',
      height: 60,
      width: 468,
      params: {},
    }

    const script = document.createElement('script')
    script.src = src
    script.dataset.adSrc = src
    script.setAttribute('data-cfasync', 'false')
    adElement.appendChild(script)
  }, [])

  return <div className="left-ad-creative" ref={adRef} />
}

function App() {
  return (
    <div className="news-page">

      {/* Left advertisement space */}
      <AdSpace position="left">
        <LeftRailAd />
      </AdSpace>

      {/* Main article */}
      <main className="article-container">
        <article className="news-article">

          <div className="top-ad">
            <span>ADVERTISEMENT</span>
            <ExternalAd
              src="https://afders.org/1/3e1c0ad8f69e3e654e4a099c658dc6fe"
            />
          </div>

          <header className="article-header">
            <span className="category">EDUCATION</span>

            <h1>
              US job openings climb to 7.7 million:
              Is this good news for H-1B workers?
            </h1>

            <p className="article-summary">
              US job openings rose to 7.739 million in October,
              the highest since May 2024, but hiring declined.
              The mixed data offers a snapshot of the US jobs
              market and its implications for Indian workers.
            </p>

            <div className="article-meta">
              <span>By: India Today Education Desk</span>
              <span>New Delhi, Dec 2, 2026 · 12:59 IST</span>
            </div>
          </header>

          <div className="article-image">
            <div className="image-placeholder">
              <span>Article Image</span>
              <small>US job openings and employment</small>
            </div>

            <p className="image-caption">
              US job openings hit 2.5-year high, but hiring slows:
              What it means for Indians (AI-generated image)
            </p>
          </div>

          <div className="article-actions">
            <button type="button">AI Assist</button>
            <button type="button">Summarise This</button>
            <button type="button">Listen</button>
            <button type="button">Post a Reaction</button>
            <button type="button">Share</button>
          </div>

          <div className="article-content">

            <p>
              Job openings in the United States unexpectedly increased
              to their highest level in nearly two-and-a-half years
              in October, signalling continued resilience in the labour
              market. However, a simultaneous decline in hiring suggests
              that employers are not filling available positions at the
              same pace, creating a mixed outlook for job seekers,
              including Indian professionals working in the country.
            </p>

            <p>
              The number of available jobs rose by 214,000 to 7.739
              million on the last day of October, the highest level
              since May 2024, according to the US Bureau of Labor
              Statistics' (BLS) Job Openings and Labor Turnover Survey
              (JOLTS), as reported by Reuters.
            </p>

            <p>
              The figure exceeded economists' expectations of 7.45
              million, according to a Reuters poll. The job openings
              rate also increased to 4.6% from 4.5% in September.
            </p>

            <p>
              However, hiring declined by 104,000 to 5.365 million
              during October, while the hiring rate remained unchanged
              at 3.4%, Reuters reported.
            </p>

            <a
              className="read-more-ad"
              href="https://arwf.org/4/8bc1960824aade00f4ca0290c8f9c710"
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              Read more
            </a>

            <h2>WHICH US SECTORS ARE SEEING MORE JOB OPENINGS?</h2>

            <p>
              The increase in vacancies was not uniform across
              industries. Financial activities recorded the biggest
              monthly rise, with openings increasing by 161,000,
              largely driven by finance and insurance.
            </p>

            <p>
              Professional and business services added 108,000
              vacancies, while healthcare and social assistance
              recorded an increase of 85,000. Retail trade also saw
              31,000 additional openings.
            </p>

            <p>
              However, vacancies declined in some industries.
              Construction recorded a fall of 51,000, manufacturing
              lost 27,000 openings, while transportation, warehousing
              and utilities saw a decline of 87,000, according to Reuters.
            </p>

            <p>
              This suggests that labour demand is evolving differently
              across industries rather than pointing to a broad-based
              hiring boom.
            </p>

            <h2>WHAT DOES THIS MEAN FOR INDIAN H-1B VISA HOLDERS?</h2>

            <p>
              The increase in US vacancies could potentially create
              opportunities for Indian professionals already working
              in America, particularly those employed in finance,
              professional services, healthcare and technology-related
              roles.
            </p>

            <p>
              For H-1B visa holders looking to switch employers, a larger
              pool of vacancies could offer more options. However, the
              rise in job openings does not automatically translate
              into more opportunities for foreign workers. Employers
              must also be willing and eligible to sponsor their
              work authorisation.
            </p>

            <p>
              The situation is particularly important amid tighter
              immigration scrutiny. In September, US President Donald
              Trump signed an executive order directing federal agencies
              to consider whether employers sponsoring H-1B workers had
              laid off, or planned to lay off, similarly placed American
              employees.
            </p>

            <p>
              Companies laying off American workers could face additional
              scrutiny when sponsoring H-1B professionals, adding another
              layer of uncertainty for Indian workers.
            </p>

            <h2>COULD MORE TECHNOLOGY JOBS MOVE TO INDIA?</h2>

            <p>
              The changing US employment and immigration landscape could
              also have implications for India's technology workforce.
            </p>

            <p>
              If sponsoring overseas employees becomes more expensive
              or complicated, some companies could consider expanding
              their India-based operations instead of relocating every
              skilled professional to the US.
            </p>

            <p>
              This could create opportunities in global capability
              centres (GCCs), software development, artificial
              intelligence, cloud engineering and product development.
            </p>

            <p>
              Higher H-1B visa costs could encourage companies to
              reconsider whether to relocate Indian professionals
              to America or expand their technology operations in India
              instead.
            </p>

            <p>
              However, rising US vacancies do not automatically mean
              more jobs will move to India. Such decisions will depend
              on business requirements, operating costs, customer needs
              and the availability of skilled professionals.
            </p>

            <div className="in-article-ad">
              <span>ADVERTISEMENT</span>
            </div>

            <h2>US NOVEMBER JOBS REPORT IN FOCUS</h2>

            <p>
              Attention is now shifting to the November employment
              report, scheduled for release on Friday.
            </p>

            <p>
              According to a Reuters poll of economists, nonfarm payrolls
              are expected to have increased by 90,000 in November,
              following a gain of 165,000 in October. The unemployment
              rate is forecast to remain unchanged at 4.1%.
            </p>

            <p>
              The upcoming figures could provide further clarity on
              whether the US labour market is maintaining its resilience
              or beginning to lose momentum.
            </p>

            <p className="article-end">- Ends</p>

          </div>
        </article>
      </main>

      {/* Right advertisement space */}
      <AdSpace position="right">
        <div className="right-ad-units">
          <ExternalAd
            src="https://bicea.org/21/ff7e3a029d9e2cfedf953872eae5ba81"
            containerId="container-ff7e3a029d9e2cfedf953872eae5ba81"
            async
            fetchPriority="high"
          />
          <ExternalAd
            src="https://bicea.org/14/ef3a78021660900ba2e14af0a9c3ab4a"
          />
        </div>
      </AdSpace>

    </div>
  )
}

export default App