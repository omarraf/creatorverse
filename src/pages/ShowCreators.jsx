import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import Card from '../components/Card';

const ShowCreators = () => {
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .order('created_at', { ascending: true });
      setCreators(data);
    };
    fetchCreators();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Creatorverse</h1>
        <Link to="/new" role="button">Add Creator</Link>
      </header>
      
      <main>
        {creators && creators.length > 0 ? (
          <div className="grid">
            {creators.map((creator) => (
              <Card key={creator.id} creator={creator} />
            ))}
          </div>
        ) : (
          <p>No creators found. <Link to="/new">Add the first one!</Link></p>
        )}
      </main>
    </div>
  );
};

export default ShowCreators;