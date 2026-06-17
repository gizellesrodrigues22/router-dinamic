import { useParams } from 'react-router-dom';
import movies from '../data/movies';

function Card() {
    const { slug } = useParams();
    
    //Slug//
    const currentMovie = movies.find((element) => element.slug === slug);

   
    if (!currentMovie) {
        return (
            <div style={{ color: 'red', fontWeight: 'bold' }}>
                <h3>404 - Película no encontrada</h3>
                <p>La película con la ruta "{slug}" no existe en nuestra base de datos.</p>
            </div>
        );
    }

    return (
        <div className="movie-card" style={{
            display: 'flex',
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '20px',
            maxWidth: '700px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            gap: '20px'
        }}>
            <img 
                src={currentMovie.image} 
                alt={currentMovie.title} 
                style={{ width: '150px', height: '225px', objectFit: 'cover', borderRadius: '4px' }} 
            />
            <div className="movie-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 style={{ marginTop: 0 }}>{currentMovie.title}</h2>
                <p style={{ lineHeight: '1.6', color: '#444' }}>{currentMovie.info}</p>
            </div>
        </div>
    );
}

export default Card;