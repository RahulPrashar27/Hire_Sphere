import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserIcon
} from '../../components/common/Icons';

const ROLE_HOME = {
  candidate: '/candidate/overview',
  recruiter: '/recruiter/overview',
  admin: '/admin/overview'
};

const PREVIEW_STAGES = [
  { role: 'Senior Frontend Engineer', company: 'TechNova Labs', stage: 'Interview Scheduled', match: 92 },
  { role: 'Product Designer', company: 'CloudScale Systems', stage: 'Shortlisted', match: 86 },
  { role: 'Backend Node.js Developer', company: 'FinEdge Core', stage: 'Selected', match: 95 }
];

const HomePage = () => {
  const { user, token } = useSelector((state) => state.auth);

  return (
    <main className="container py-4 py-lg-5">
      <section className="hero-panel p-4 p-md-5 mb-4 mb-lg-5">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-7">
            <span className="hero-kicker mb-3">
              <SparklesIcon className="icon-size-4" />
              <span>Modern Applicant Tracking &amp; Hiring</span>
            </span>
            <h1 className="hero-title mb-3">
              Find the right opportunity.{' '}
              <span className="hero-title-accent">Build the right team.</span>
            </h1>
            <p className="hero-description mb-4">
              HireSphere connects ambitious candidates and high-velocity hiring teams with
              transparent skill matching, structured interview scheduling, and real-time pipeline updates.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Button as={Link} to="/jobs" size="lg" className="d-inline-flex align-items-center gap-2">
                <span>Browse Open Jobs</span>
                <ArrowRightIcon className="icon-size-4" />
              </Button>
              {token && user ? (
                <Button as={Link} to={ROLE_HOME[user.role] || '/'} variant="secondary" size="lg">
                  Go to {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard
                </Button>
              ) : (
                <Button as={Link} to="/register" variant="secondary" size="lg">
                  Create Free Account
                </Button>
              )}
            </div>

            <div className="hero-metrics">
              <div>
                <div className="hero-metric-value">3 Portals</div>
                <div className="hero-metric-label">Candidate, Recruiter &amp; Admin</div>
              </div>
              <div>
                <div className="hero-metric-value">Live Sync</div>
                <div className="hero-metric-label">Instant Socket Notifications</div>
              </div>
              <div>
                <div className="hero-metric-value">Smart Fit</div>
                <div className="hero-metric-label">Skill Overlap Scoring</div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hs-pipeline-preview">
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                <div className="d-flex align-items-center gap-2">
                  <span className="hs-kpi-icon hs-kpi-icon-indigo" style={{ width: '2rem', height: '2rem' }}>
                    <CalendarIcon className="icon-size-4" />
                  </span>
                  <div>
                    <div className="small fw-bold text-dark">Live Hiring Pipeline</div>
                    <div className="font-11 text-secondary">End-to-end application tracking</div>
                  </div>
                </div>
                <Badge variant="success">Active</Badge>
              </div>

              <div className="stack-2">
                {PREVIEW_STAGES.map((item) => (
                  <div key={item.role} className="hs-preview-stage">
                    <div className="min-w-0">
                      <div className="small fw-bold text-dark text-truncate">{item.role}</div>
                      <div className="font-11 text-secondary">{item.company}</div>
                    </div>
                    <div className="text-end shrink-0">
                      <Badge status={item.stage}>{item.stage}</Badge>
                      <div className="font-11 fw-semibold text-primary mt-1">{item.match}% Match</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-top d-flex align-items-center justify-content-between small">
                <span className="text-secondary d-inline-flex align-items-center gap-1">
                  <CheckCircleIcon className="icon-size-4 text-success" />
                  <span>One-click .ICS &amp; offer letters</span>
                </span>
                <Link to="/jobs" className="fw-semibold text-primary hover-underline">
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-3 g-lg-4 mb-4 mb-lg-5" aria-label="Platform features">
        <div className="col-md-6 col-lg-4">
          <article className="feature-card">
            <div className="feature-card-icon hs-kpi-icon-indigo">
              <UserIcon className="icon-size-5" />
            </div>
            <h2>For Job Seekers</h2>
            <p>
              Build a rich profile, upload your PDF resume, see instant skill overlap percentages,
              and track every interview round in one place.
            </p>
          </article>
        </div>
        <div className="col-md-6 col-lg-4">
          <article className="feature-card">
            <div className="feature-card-icon hs-kpi-icon-sky">
              <BriefcaseIcon className="icon-size-5" />
            </div>
            <h2>For Recruiters</h2>
            <p>
              Publish openings, screen applicants through customizable pipeline stages, schedule
              interviews with calendar invites, and issue offer letters.
            </p>
          </article>
        </div>
        <div className="col-md-6 col-lg-4">
          <article className="feature-card">
            <div className="feature-card-icon hs-kpi-icon-emerald">
              <ShieldCheckIcon className="icon-size-5" />
            </div>
            <h2>For Administrators</h2>
            <p>
              Verify company profiles, monitor platform-wide hiring funnels, moderate listings,
              and resolve reports with full audit logs.
            </p>
          </article>
        </div>
      </section>

      <section className="hs-cta-banner d-flex flex-wrap align-items-center justify-content-between gap-4">
        <div>
          <h2 className="fs-4 fw-bold mb-1">Ready to streamline your next career move or hire?</h2>
          <p className="small mb-0">
            Jump into open roles right away or sign in to access your role-specific workspace.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button as={Link} to="/jobs" variant="light" className="fw-semibold">
            View Open Roles
          </Button>
          {!token && (
            <Button as={Link} to="/login" variant="primary" className="fw-semibold">
              Sign In
            </Button>
          )}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
