function MovieCard({ movie, isSelected, onSelect }) {
  return (
    <label
      className={`
        block p-4  cursor-pointer
        transition-all duration-200 text-start
        ${isSelected 
          ? 'border-blue-500 bg-blue-50 shadow-md' 
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
        }
      `}
    >
      <input
        type="radio"
        name="movie"
        value={movie.id}
        checked={isSelected}
        onChange={onSelect}
        
        className="sr-only"
        required
      />
      <div className="flex items-center">
        <div className={`
          w-5 h-5 rounded-full border-2 mr-3 shrink-0
          
          ${isSelected 
            ? 'border-blue-500 bg-blue-500' 
            : 'border-gray-300 bg-white'
          }
        `}>
          {isSelected && (
            <div className="w-full h-full rounded-full bg-white scale-50"></div>
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">
            {movie.title} ({movie.year})
          </h3>
          <p className="text-sm text-gray-600">
            Director: {movie.director}
          </p>
        </div>
      </div>
    </label>
  );
}

export default MovieCard;
