import { movies } from '../constants/Movies';
import MovieCard from './MovieCard';

function MoviesList({ selectedMovieId, onMovieSelect, error }) {
  const handleMovieSelect = (movieId) => {
    onMovieSelect(movieId);
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-start text-gray-700 mb-3">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </label>
      <div className={` border rounded-xl text-sm ${error ? 'border-red-400' : 'border-hidden'}`}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isSelected={selectedMovieId === movie.id}
            onSelect={() => handleMovieSelect(movie.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default MoviesList;
