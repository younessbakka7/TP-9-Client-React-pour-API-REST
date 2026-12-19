import React, { useState } from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCompteAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            TP 9 : Client React pour API REST
          </span>
        </div>
      </nav>
      <CompteForm onCompteAdded={handleCompteAdded} />
      <CompteList refreshKey={refreshKey} />
    </div>
  );
}

export default App;
