import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-page">
      <div className="login-panel">
        <h2>Sign in to your account</h2>
        <p>Use any placeholder credentials to preview the layout.</p>
        <form>
          <label>
            Email
            <input type="email" placeholder="hello@company.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" />
          </label>
          <button type="button">Continue</button>
        </form>
        <p>
          Back to{' '}
          <Link to="/dashboard" className="link-inline">
            Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
