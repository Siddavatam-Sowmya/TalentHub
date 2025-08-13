import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';

function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState(''); // Separate state for re-entered password
  const [studentId, setStudentId] = useState('');
  const [gender, setGender] = useState('');
  const [institute, setInstitute] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    if (!email || !password || !rePassword || !studentId || !gender || !institute) {
      setError('Please fill in all fields.');
      return;
    }

    // Check if passwords match
    if (password !== rePassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!/^\d+$/.test(studentId)) {
      setError('Student ID should only contain numbers.');
      return;
    }

    console.log('User signed up:', { email, studentId, gender, institute });
    setError(''); // Clear any previous error message
    navigate('/activities'); // Navigate to activities page
  };

  return (
    <div className="signup-container">
      <div className="background-image"></div>
      <div className="login-wrapper">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Re-Enter Password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
            pattern="\d+" // Ensures only numbers
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            placeholder="Institute Name"
            value={institute}
            onChange={(e) => setInstitute(e.target.value)}
            required
          />
          {error && <div className="error-message">{error}</div>}
          <div className="login-link">
            <p>
              Already have an account?{' '}
              <button type="button" onClick={() => navigate('/login')}>
                Login here
              </button>
            </p>
          </div>
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
