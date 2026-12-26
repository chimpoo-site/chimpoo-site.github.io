import { createRoot } from 'react-dom/client';
import {
  PolicyPageKey,
  StandalonePolicyShell,
} from '../components/StandalonePolicyShell';
import '../index.css';

const rootEl = document.getElementById('root')!;
const pageKey = (rootEl.dataset.page || 'privacy-policy') as PolicyPageKey;

createRoot(rootEl).render(<StandalonePolicyShell pageKey={pageKey} />);
