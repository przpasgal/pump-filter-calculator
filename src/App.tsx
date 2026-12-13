import { useFilterForm } from './controller/useFilterForm';
import { FilterForm } from './view/FilterForm';
import { SiteHeader } from './view/SiteHeader';

export function App() {
  const controller = useFilterForm();
  return (
    <>
      <SiteHeader />
      <FilterForm {...controller} />
    </>
  );
}
