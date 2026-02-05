import { useState } from "react";

export default function Auth({ onLogin, onRegister }) {
  const [activeTab, setActiveTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Digite um email válido!");
      return;
    }
    if (!password) {
      setError("Digite a senha!");
      return;
    }

    setError("");
    if (activeTab === "login") onLogin({ email, password });
    else onRegister({ email, password });

    setEmail("");
    setPassword("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to CodeLeap</h1>
      <div style={styles.tabs}>
        <button
          style={activeTab === "login" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("login")}
        >
          Conecte-se
        </button>
        <button
          style={activeTab === "register" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("register")}
        >
          Cadastre-se
        </button>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        {error && <p style={styles.error}>{error}</p>}
        <button type="submit" style={styles.button}>
          {activeTab === "login" ? "Entrar" : "Cadastrar"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  tabs: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "20px",
  },
  tab: {
    padding: "10px 20px",
    cursor: "pointer",
    background: "none",
    border: "none",
    fontSize: "16px",
    color: "#555",
  },
  activeTab: {
    padding: "10px 20px",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    borderRadius: "8px",
    fontSize: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontSize: "16px",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
};
