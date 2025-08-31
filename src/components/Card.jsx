import { Link } from 'react-router-dom';

const Card = ({ creator }) => {
  return (
    <article>
      {creator.imageURL && (
        <img src={creator.imageURL} alt={creator.name} />
      )}
      <header>
        <h3>{creator.name}</h3>
      </header>
      <p>{creator.description}</p>
      <footer>
        <Link to={creator.url} target="_blank" rel="noopener noreferrer" role="button">
          Visit Channel
        </Link>
        <Link to={`/creator/${creator.id}`} role="button" className="secondary">
          View Details
        </Link>
      </footer>
    </article>
  );
};

export default Card;