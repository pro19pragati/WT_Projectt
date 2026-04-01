import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Interests() {
  const [interest, setInterest] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    localStorage.setItem("interest", interest);
    navigate("/swipe");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Select Your Interest</h2>

      <select onChange={(e) => setInterest(e.target.value)}>
        <option value="">Select</option>
        <option value="beach">Beach</option>
        <option value="mountains">Mountains</option>
        <option value="city">City</option>
        <option value="temple">Temple</option>
        <option value="museum">Museum</option>
        <option value="adventure">Adventure</option>
        <option value="haunted">Haunted</option>
        <option value="others">Others</option>
      </select>

      <br /><br />

      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
}

export default Interests;
