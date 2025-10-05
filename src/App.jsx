import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./index.css";

function TogglePassword() {
  const [showpassword, setShowPassword] = useState(false);
  return (
    <div className="container">
      <h1 className="title">Toggle Password</h1>
      <div className="password-wrapper">
        <input
          type={showpassword ? "text" : "password"}
          id="password"
          placeholder="Enter password"
          className="password-input"
          data-testid="password-input"
        />
          <span
          onClick={() => setShowPassword(!showpassword)}
          className="icon"
          data-testid="toggle-icon"
        >
          {showpassword ? <Eye size={18} /> : <EyeOff size={18}  />}
        </span>
      </div>
      <span className="visibility-label" data-testid="visibility-label">
        {showpassword ? "Password Visible" : "Password Hidden"}
      </span>
    </div>
  );
}

export default TogglePassword;
