import { UserProvider } from './components/UserProvider';
import Rout from './routes/routes';


function App() {
  return (
    <UserProvider>
      <Rout />
    </UserProvider>
  );
}

export default App;
