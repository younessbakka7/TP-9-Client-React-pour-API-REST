import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteList({ refreshKey }) {
  // Déclaration d'un état pour stocker les comptes
  const [comptes, setComptes] = useState([]);
  const [error, setError] = useState('');

  // Utilisation de useEffect pour effectuer un appel à l'API dès le chargement
  // et à chaque ajout de compte via refreshKey
  useEffect(() => {
    setError('');
    axios
      .get(`${API_BASE_URL}/comptes`)
      .then((response) => setComptes(response.data)) // Mise à jour de l'état avec les données récupérées
      .catch((err) => {
        console.error(err); // Gestion des erreurs
        setError("Impossible de charger les comptes depuis l'API REST.");
      });
  }, [refreshKey]);

  return (
    <div className="container mt-4 mb-5">
      <h2>Liste des Comptes</h2>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Solde</th>
            <th>Date de Création</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {comptes.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                Aucun compte disponible.
              </td>
            </tr>
          ) : (
            comptes.map((compte) => (
              <tr key={compte.id}>
                <td>{compte.id}</td>
                <td>{compte.solde}</td>
                <td>{compte.dateCreation}</td>
                <td>{compte.type}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CompteList;
