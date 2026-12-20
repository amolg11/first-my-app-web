import { AccountDashboard } from "../feature/auth/AccountDashboard";
import { AuthPage } from "../feature/auth/AuthPage";
import { useAuth } from "../feature/auth/useAuth";

function App() {
  const auth = useAuth();

  if (auth.user) {
    return <AccountDashboard user={auth.user} onSignOut={auth.signOut} />;
  }

  return <AuthPage {...auth} />;
}

export default App;
