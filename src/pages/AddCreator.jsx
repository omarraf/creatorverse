import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const AddCreator = () => {
  const navigate = useNavigate();
  const [creator, setCreator] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCreator(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const createCreator = async (event) => {
    event.preventDefault();
    
    await supabase
      .from('creators')
      .insert({
        name: creator.name,
        url: creator.url,
        description: creator.description,
        imageURL: creator.imageURL || null
      });

    navigate('/');
  };

  return (
    <div className="container">
      <nav>
        <Link to="/">← Back to All Creators</Link>
      </nav>
      
      <main>
        <h1>Add New Creator</h1>
        <form onSubmit={createCreator}>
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

          <input type="submit" value="Create Creator" />
        </form>
      </main>
    </div>
  );
};

export default AddCreator;