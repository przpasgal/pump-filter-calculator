import './SiteHeader.css';

export function SiteHeader() {
  return (
    <header className="site-header">
      <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Galkor" />
    </header>
  );
}
