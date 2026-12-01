import { Action, PageHero } from '../components/Elements.jsx';
import { SectionNav } from '../components/Shell.jsx';

export default function NotFound() {
  return <div className="container detail-page not-found">
    <PageHero title="Page not found" label="404" description="This address doesn’t match a page in the portfolio." kind="orbit" />
    <div className="page-body"><Action to="/projects" filled>Explore Projects</Action></div>
    <SectionNav section="missing" />
  </div>;
}
