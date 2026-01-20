import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Données mockées correspondant aux jobs de JobList
  useEffect(() => {
    const mockJobs = {
      1: {
        id: 1,
        job_title: 'Développeur React Junior - Dakar',
        employer_name: 'EIT ISEP Tech',
        job_country: 'Sénégal',
        location: 'Dakar Centre',
        salary: '400,000 - 600,000 FCFA/mois',
        type: 'CDI Junior',
        description: `Rejoignez l'équipe EIT ISEP Tech à Dakar ! 

Responsabilités:
• Développement frontend React/JS
• Création de portfolios interactifs
• Intégration APIs météo/emplois
• Applications mobiles responsive

Compétences requises:
✅ React, JavaScript, CSS
✅ Git/GitHub Pages déploiement
✅ APIs REST (OpenWeatherMap...)
✅ Design moderne (gradients EIT)

Avantages:
💰 Salaire compétitif junior
📍 Dakar Centre (proche ISEP)
💻 Mac/PC fourni + remote 2j/sem
🎓 Formation continue React/Angular

Postulez avec votre portfolio GitHub!`,
        skills: ['React', 'JavaScript', 'CSS', 'GitHub', 'API'],
        posted: 'Il y a 3 jours'
      },
      2: {
        id: 2,
        job_title: 'Frontend Dev Angular',
        employer_name: 'Startup Sénégal',
        job_country: 'Sénégal',
        location: 'Dakar Almadies',
        salary: '500,000 - 800,000 FCFA/mois',
        type: 'CDD 12 mois',
        description: `Développeur Angular expérimenté pour startup tech à Dakar.

Stack: Angular 17, TypeScript, RxJS, NgRx
Projet: Plateforme e-learning sénégalaise
Équipe: 5 devs + 2 designers
Méthodo: Agile/Scrum quotidien

Impératif: 2+ ans Angular
Atout: Expérience PWA/SSR`,
        skills: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'PWA'],
        posted: 'Il y a 1 jour'
      },
      3: {
        id: 3,
        job_title: 'Fullstack PHP/Laravel',
        employer_name: 'Agence Web Dakar',
        job_country: 'Sénégal',
        location: 'Thiès (remote possible)',
        salary: '450,000 FCFA/mois',
        type: 'Freelance 6 mois',
        description: `Mission fullstack pour site e-commerce sénégalais.

Backend: Laravel 11, MySQL, Redis
Frontend: React ou Alpine.js
Déploiement: AWS/DigitalOcean
API: REST + WebSockets realtime

Stack obligatoire:
✅ Laravel 10+
✅ MySQL/PostgreSQL
✅ Git/Docker
✅ Linux (Ubuntu/Debian)

Remote OK depuis Thiès/Dakar.`,
        skills: ['PHP', 'Laravel', 'MySQL', 'Docker', 'AWS'],
        posted: 'Il y a 5 jours'
      }
    };

    setJob(mockJobs[id] || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '70vh', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontSize: '1.2rem' 
      }}>
        🔍 Chargement de l'offre...
      </div>
    );
  }

  if (!job) {
    return (
      <div style={{ 
        minHeight: '70vh', 
        display: 'flex', flexDirection: 'column', alignItems: 'center', 
        color: 'white', textAlign: 'center', padding: '2rem' 
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>❌ Offre non trouvée</h2>
        <Link to="/" style={{
          background: '#10b981', color: 'white', padding: '1rem 2rem',
          borderRadius: '25px', textDecoration: 'none', fontWeight: 'bold'
        }}>
          ← Retour aux offres
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Header offre */}
      <div style={{
        background: 'rgba(255,255,255,0.95)', padding: '2rem', 
        borderRadius: '20px', marginBottom: '2rem', boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', color: '#1a365d', marginBottom: '0.5rem' }}>
              👨‍💻 {job.job_title}
            </h1>
            <div style={{ color: '#10b981', background: '#f0fdf4', padding: '0.5rem 1rem', 
                          borderRadius: '20px', display: 'inline-block', fontSize: '1.1rem' }}>
              {job.type}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#059669' }}>
              {job.salary}
            </div>
            <div style={{ color: '#666', fontSize: '0.9rem' }}>{job.posted}</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.9rem' }}>
            🏢 {job.employer_name}
          </span>
          <span style={{ background: '#f0fdf4', color: '#166534', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.9rem' }}>
            📍 {job.location}
          </span>
        </div>
      </div>

      {/* Description complète */}
      <div style={{ background: 'rgba(255,255,255,0.9)', padding: '2rem', borderRadius: '15px' }}>
        <h3 style={{ color: '#1a365d', fontSize: '1.5rem', marginBottom: '1rem' }}>📋 Description</h3>
        <div style={{ lineHeight: '1.7', color: '#333', whiteSpace: 'pre-line' }}>
          {job.description}
        </div>
      </div>

      {/* Compétences */}
      <div style={{ 
        background: 'rgba(255,255,255,0.9)', padding: '2rem', 
        borderRadius: '15px', marginTop: '1rem' 
      }}>
        <h3 style={{ color: '#1a365d', fontSize: '1.5rem', marginBottom: '1rem' }}>🛠️ Compétences requises</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
          {job.skills.map((skill, index) => (
            <span key={index} style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white', padding: '0.5rem 1.2rem', borderRadius: '25px',
              fontSize: '0.95rem', fontWeight: '500'
            }}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'center' }}>
        <a href="mailto:contact@ibrahima-tall.com?subject=Postulation%20React%20Junior" style={{
          background: '#10b981', color: 'white', padding: '1.2rem 3rem',
          borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold',
          fontSize: '1.1rem', boxShadow: '0 8px 25px rgba(16,185,129,0.4)'
        }}>
          🚀 Postuler maintenant
        </a>
        <Link to="/" style={{
          background: 'transparent', color: '#1a365d', padding: '1.2rem 3rem',
          border: '2px solid #1a365d', borderRadius: '30px', textDecoration: 'none',
          fontWeight: 'bold', fontSize: '1.1rem'
        }}>
          ← Voir toutes les offres
        </Link>
      </div>

      <p style={{ textAlign: 'center', color: '#666', marginTop: '3rem', fontSize: '0.9rem' }}>
        Ibrahima Tall - Job Board EIT ISEP Abdoulaye LY Thiès 🚀
      </p>
    </div>
  );
};

export default JobDetail;
