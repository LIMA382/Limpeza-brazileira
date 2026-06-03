import { Theme } from './settings/types';
import { LimpezaBrasileira } from './components/generated/LimpezaBrasileira';

let theme: Theme = 'light';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  return <LimpezaBrasileira />;
}

export default App;
