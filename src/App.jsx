import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Auth from "./authentication/Auth.jsx";
import Home from "./components/posts/Home.jsx";

function AppContent() {
  const { user, login, register, logout } = useAuth();

  return (
    <>
      {!user ? (
        <Auth onLogin={login} onRegister={register} />
      ) : (
        <div>
          <button onClick={logout} style={{ margin: "20px", padding: "10px" }}>Logout</button>
          <Home user={user} />
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
