import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('React developer');
  const [filter, setFilter] = useState(''); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Données mockées (API RapidAPI plus tard)
    const mockJobs = [
      { 
        id: 1, 
        job_title: 'Développeur React Junior - Dakar', 
        employer_name: 'EIT ISEP Tech',
        job_country: 'Sénégal',
        job_description: 'React, JavaScript, Portfolio obligatoire. Poste junior à Dakar.',
        location: 'Dakar'
      },
      { 
        id: 2, 
        job_title: 'Frontend Dev Angular', 
        employer_name: 'Startup Sénégal',
        job_country: 'Sénégal',
        job_description: 'Angular 17, TypeScript, Dakar centre.',
        location: 'Dakar'
      },
      { 
        id: 3, 
        job_title: 'Fullstack PHP/Laravel', 
        employer_name: 'Agence Web Dakar',
        job_country: 'Sénégal',
        job_description: 'PHP, Laravel, MySQL, remote Dakar.',
        location: 'Thiès'
      }
    ];
    setJobs(mockJobs);
    setLoading(false);
  }, []);

  const filteredJobs = jobs.filter(job => 
    job.job_title.toLowerCase().includes(search.toLowerCase()) &&
    (!filter || job.job_title.toLowerCase().includes(filter.toLowerCase()))
  );

  if (loading) return <div style={{color: 'white', textAlign: 'center'}}>Chargement des offres...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Recherche */}
      <input 
        type="text" 
        placeholder="Rechercher 'React', 'PHP', 'Dakar'..." 
        value={search} 
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', padding: '1rem', marginBottom: '1rem', 
          borderRadius: '25px', border: 'none', fontSize: '1.1rem',
          background: 'rgba(255,255,255,0.9)', color: '#1a365d'
        }}
      />
      
      {/* Filtres */}
      <select 
        onChange={e => setFilter(e.target.value)}
        style={{
          padding: '0.8rem 1.5rem', marginBottom: '2rem', 
          borderRadius: '25px', border: 'none', fontSize: '1rem',
          background: '#10b981', color: 'white', cursor: 'pointer'
        }}
      >
        <option value="">📊 Tous les niveaux</option>
        <option value="junior">👶 Junior</option>
        <option value="senior">💼 Senior</option>
        <option value="dakar">📍 Dakar</option>
      </select>

      {/* Liste des jobs */}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredJobs.map(job => (
          <div key={job.id} style={{
            background: 'rgba(255,255,255,0.95)', 
            padding: '1.5rem', borderRadius: '15px', 
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
          }}>
            <Link 
              to={`/job/${job.id}`} 
              style={{ 
                color: '#1a365d', textDecoration: 'none', 
                fontWeight: 'bold', fontSize: '1.3rem', 
                display: 'block', marginBottom: '0.5rem'
              }}
            >
              👨‍💻 {job.job_title}
            </Link>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>
              🏢 {job.employer_name} | 📍 {job.location}
            </p>
            <p style={{ color: '#333', lineHeight: '1.5' }}>
              {job.job_description}
            </p>
          </div>
        ))}
      </div>
      
      {filteredJobs.length === 0 && (
        <div style={{ textAlign: 'center', color: '#10b981', marginTop: '2rem' }}>
          ❌ Aucune offre trouvée. Essayez "React" ou "Dakar"
        </div>
      )}
    </div>
  );
};

export default JobList;
