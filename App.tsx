// App.tsx
import { PaperProvider } from 'react-native-paper';
import { Navigation } from './src/navigations/index';

export default function App() {
 return (
    <PaperProvider>
      <Navigation />
    </PaperProvider>
  );

}