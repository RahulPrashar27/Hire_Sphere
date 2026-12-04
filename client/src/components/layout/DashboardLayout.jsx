import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  BarChartIcon,
  BellIcon,
  BookmarkIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalendarIcon,
  DashboardIcon,
  FileTextIcon,
  FlagIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UserIcon,
  UsersIcon
} from '../common/Icons';

const NAV_BY_ROLE = {
  candidate: [
    { to: '/candidate/overview', label: 'Dashboard Overview', Icon: DashboardIcon },
    { to: '/jobs', label: 'Browse Jobs', Icon: BriefcaseIcon },
    { to: '/candidate/saved-jobs', label: 'Saved Jobs', Icon: BookmarkIcon },
    { to: '/candidate/applications', label: 'My Applications', Icon: FileTextIcon },
    { to: '/candidate/profile', label: 'Profile & Resume', Icon: UserIcon },
    { to: '/candidate/interviews', label: 'Interview Calendar', Icon: CalendarIcon },
    { to: '/candidate/notifications', label: 'Notifications', Icon: BellIcon },
    { to: '/candidate/settings', label: 'Account Settings', Icon: SettingsIcon }
  ],
  recruiter: [
    { to: '/recruiter/overview', label: 'Overview & Analytics', Icon: BarChartIcon },
    { to: '/recruiter/company', label: 'Company Profile', Icon: BuildingIcon },
    { to: '/recruiter/jobs', label: 'Manage Jobs', Icon: BriefcaseIcon },
    { to: '/recruiter/applicants', label: 'Applicants & Pipeline', Icon: UsersIcon },
    { to: '/recruiter/interviews', label: 'Interviews & Feedback', Icon: CalendarIcon },
    { to: '/recruiter/activity', label: 'Notifications & Activity', Icon: BellIcon },
    { to: '/recruiter/settings', label: 'Account Settings', Icon: SettingsIcon }
  ],
  admin: [
    { to: '/admin/overview', label: 'Platform Analytics', Icon: BarChartIcon },
    { to: '/admin/users', label: 'User Management', Icon: UsersIcon },
    { to: '/admin/companies', label: 'Company Verification', Icon: ShieldCheckIcon },
    { to: '/admin/jobs', label: 'Job Moderation', Icon: BriefcaseIcon },
    { to: '/admin/reports', label: 'Reports & Activity Logs', Icon: FlagIcon },
    { to: '/admin/settings', label: 'Account Settings', Icon: SettingsIcon }
  ]
};

const DashboardLayout = () => {
  const user = useSelector((state) => state.auth.user);
  const links = NAV_BY_ROLE[user?.role] || [];

  return (
    <div className="container py-4 py-lg-5">
      <div className="row g-4">
        <aside className="col-lg-3 dashboard-sidebar">
          <div className="content-card p-3">
            <div className="px-2 pb-3 mb-2 border-bottom">
              <span className="hs-sidebar-portal-badge">{user?.role} Portal</span>
              <div className="fw-bold text-dark text-truncate mt-2">{user?.name}</div>
              {user?.email && (
                <div className="font-11 text-secondary text-truncate">{user.email}</div>
              )}
            </div>
            <nav className="nav dashboard-nav flex-lg-column">
              {links.map(({ to, label, Icon }) => (
                <NavLink key={to} to={to} className="nav-link">
                  <Icon className="icon-size-4 shrink-0" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>
        <main className="col-lg-9 dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
