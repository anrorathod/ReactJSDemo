import React, { useState, useEffect } from "react"; 

function UserDashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 20000); // simulate API
  }, []);

  return (
    <div>
      <h3>Dashboard</h3>

      {loading ? (
        <>
        <div className="placeholder-glow">
            <span className="placeholder col-12 mb-2"></span>
            <span className="placeholder col-8 mb-2"></span>
            <span className="placeholder col-6"></span>
        </div>
        </>
      ) : (
        <p>✅ Data loaded successfully!</p>
      )}
    </div>
  );
} 
export default UserDashboard;