import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

const ViewCreator = () => {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    const fetchCreator = async () => {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single();
      setCreator(data);
    };
    fetchCreator();
  }, [id]);

  if (!creator) {
    return (
      <div className="container">
        <div className="loading">Loading creator details...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <nav>
        <Link to="/">← Back to All Creators</Link>
      </nav>
      
      <main>
        <article>
          {creator.imageURL && (
            <img src={creator.imageURL} alt={creator.name} />
          )}
          <header>
            <h1>{creator.name}</h1>
          </header>
          <p>{creator.description}</p>
          <footer>
            <Link to={creator.url} target="_blank" rel="noopener noreferrer" role="button">
              Visit Channel
            </Link>
            <Link to={`/edit/${creator.id}`} role="button" className="secondary">
              Edit Creator
            </Link>
          </footer>
        </article>
      </main>
    </div>
  );
};

export default ViewCreator;