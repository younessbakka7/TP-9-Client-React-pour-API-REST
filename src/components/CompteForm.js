import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteForm({ onCompteAdded }) {
  // Initialisation de l'état pour stocker les données du formulaire
  const [compte, setCompte] = useState({
    solde: '',
    dateCreation: '',
    type: 'COURANT',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Gestion des changements dans les champs du formulaire
  const handleChange = (e) => {
    setCompte({ ...compte, [e.target.name]: e.target.value });
    if (message) setMessage('');
    if (error) setError('');
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    const payload = {
      ...compte,
      solde: Number(compte.solde),
    };

    axios
      .post(`${API_BASE_URL}/comptes`, payload) // Envoie une requête POST avec les données
      .then(() => {
        setMessage('Compte ajouté'); // Confirmation de l'ajout
        setError('');
        setCompte({ solde: '', dateCreation: '', type: 'COURANT' });
        if (onCompteAdded) {
          onCompteAdded();
        }
      })
      .catch((err) => {
        console.error(err); // Gestion des erreurs
        setError("Erreur lors de l'ajout du compte.");
        setMessage('');
      });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Compte</h2>
      {message && (
        <div className="alert alert-success" role="alert">
          {message}
        </div>
      )}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input
            type="number"
            name="solde"
            className="form-control"
            value={compte.solde}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input
            type="date"
            name="dateCreation"
            className="form-control"
            value={compte.dateCreation}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select
            name="type"
            className="form-select"
            value={compte.type}
            onChange={handleChange}
          >
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>
    </div>
  );
}

export default CompteForm;
