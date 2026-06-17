import { Link, Outlet } from 'react-router-dom';
import movies from '../data/movies';

function Layout() {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Cartelera de Películas</h1>
            
            <nav style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                {movies.map((movie) => (
                    <Link 
                        key={movie.id} 
                        to={`/${movie.slug}`}
                        style={{
                            padding: '10px 15px',
                            background: '#7b2cbf',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px',
                            fontWeight: 'bold'
                        }}
                    >
                        {movie.title}
                    </Link>
                ))}
            </nav>

            <hr />
            <div style={{ marginTop: '20px' }}>
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;