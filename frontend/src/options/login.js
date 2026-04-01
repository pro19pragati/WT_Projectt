import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
const handleLogin = () => {
    navigate("/interests");
  };

  return (
    <div>
      <h4>BlogId: <input type="text" placeholder="BlogId" /></h4>
      <h4>Password: <input type="password" placeholder="Password" /></h4>
      {/* create input fields for BlogId and Password */}
      <button onClick={handleLogin}>Login</button>
      {/* sign up page for someone who is making new id */}
      <p>Don't have an account? <a href="/signup">Sign Up</a></p>
     
    </div>
  ); 
  
}


export default Login;