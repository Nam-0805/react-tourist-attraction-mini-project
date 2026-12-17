function TagButton({ tag, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(tag)}
      className="underline hover:text-primary"
    >
      {tag}
    </button>
  );
}

/**
 * Shows "หมวด tag1 tag2 ... และ lastTag". Clicking a tag passes it to `onTagClick`.
 */
function TripTags({ tags, onTagClick }) {
  const firstTags = tags.slice(0, -1);
  const lastTag = tags.at(-1);

  return (
    <div className="flex flex-wrap gap-2 text-sm text-gray-500">
      <span>หมวด</span>
      {firstTags.map((tag) => (
        <TagButton key={tag} tag={tag} onClick={onTagClick} />
      ))}
      {firstTags.length > 0 && <span>และ</span>}
      {lastTag && <TagButton tag={lastTag} onClick={onTagClick} />}
    </div>
  );
}

export default TripTags;
