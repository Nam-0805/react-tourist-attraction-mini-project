import TripCard from "./TripCard";

function TripList({ trips, onTagClick }) {
  return (
    <div className="flex flex-col gap-10">
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
      ))}
    </div>
  );
}

export default TripList;
