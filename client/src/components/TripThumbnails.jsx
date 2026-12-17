function TripThumbnails({ photos }) {
  return (
    <div className="flex gap-5">
      {photos.map((photo) => (
        <img
          key={photo}
          src={photo}
          alt=""
          className="h-16 w-16 rounded-lg object-cover sm:h-20 sm:w-20"
        />
      ))}
    </div>
  );
}

export default TripThumbnails;
