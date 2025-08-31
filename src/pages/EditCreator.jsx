import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const EditCreator = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [creator, setCreator] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  });

  useEffect(() => {
    const fetchCreator = async () => {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single();
      
      if (data) {
        setCreator({
          name: data.name || '',
          url: data.url || '',
          description: data.description || '',
          imageURL: data.imageURL || ''
        });
      }
    };
    fetchCreator();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCreator(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const updateCreator = async (event) => {
    event.preventDefault();
    
    await supabase
      .from('creators')
      .update({
        name: creator.name,
        url: creator.url,
        description: creator.description,
        imageURL: creator.imageURL || null
      })
      .eq('id', id);

    navigate(`/creator/${id}`);
  };

  const deleteCreator = async () => {
    await supabase
      .from('creators')
      .delete()
      .eq('id', id);

    navigate('/');
  };

  return (
    <div className="container">
      <nav>
        <Link to="/">← Back to All Creators</Link>
      </nav>
      
      <main>
        <h1>Edit Creator</h1>
        <form onSubmit={updateCreator}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={creator.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            URL
            <input
              type="url"
              name="url"
              value={creator.url}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={creator.description}
              onChange={handleChange}
              required
            ></textarea>
          </label>

          <label>
            Image URL (optional)
            <input
              type="url"
              name="imageURL"
              value={creator.imageURL}
              onChange={handleChange}
            />
          </label>

          <div className="grid">
            <input type="submit" value="Update Creator" />
            <button type="button" onClick={deleteCreator} className="secondary">
              Delete Creator
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditCreator;