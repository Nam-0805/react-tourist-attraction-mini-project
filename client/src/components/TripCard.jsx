import { truncateText } from "../utils/text";
import ExternalLink from "./ExternalLink";
import TripTags from "./TripTags";
import TripThumbnails from "./TripThumbnails";
import CopyLinkButton from "./CopyLinkButton";

const MAX_DESCRIPTION_LENGTH = 100;
const THUMBNAIL_COUNT = 3;

/**
 * One trip: main photo on the left, details on the right.
 */
function TripCard({ trip, onTagClick }) {
  const [mainPhoto, ...otherPhotos] = trip.photos;

  return (
    <article className="flex flex-col gap-6 md:flex-row">
      <img
        src={mainPhoto}
        alt={trip.title}
        className="h-52 w-full shrink-0 rounded-3xl object-cover md:h-48 md:w-72"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <ExternalLink
          href={trip.url}
          className="text-xl font-medium text-gray-800 hover:text-primary"
        >
          {trip.title}
        </ExternalLink>

        <p className="text-sm text-gray-500">
          {truncateText(trip.description, MAX_DESCRIPTION_LENGTH)}
        </p>

        <ExternalLink
          href={trip.url}
          className="w-fit text-sm text-primary underline"
        >
          อ่านต่อ
        </ExternalLink>

        <TripTags tags={trip.tags} onTagClick={onTagClick} />

        <div className="mt-3 flex items-end justify-between">
          <TripThumbnails photos={otherPhotos.slice(0, THUMBNAIL_COUNT)} />
          <CopyLinkButton url={trip.url} />
        </div>
      </div>
    </article>
  );
}

export default TripCard;
