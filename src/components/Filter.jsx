import { useId } from 'react'

export function Filter({ titleQuery, minRating, onTitleChange, onMinRatingChange }) {
  const titleId = useId()
  const ratingId = useId()

  return (
    <div className="filter">
      <div className="filter-field">
        <label htmlFor={titleId}>Title</label>
        <input
          id={titleId}
          type="text"
          placeholder="Search by title"
          value={titleQuery}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>
      <div className="filter-field">
        <label htmlFor={ratingId}>Min Rating</label>
        <input
          id={ratingId}
          type="number"
          min={0}
          max={5}
          step={1}
          value={minRating}
          onChange={(e) => onMinRatingChange(Number(e.target.value) || 0)}
        />
      </div>
    </div>
  )
}


