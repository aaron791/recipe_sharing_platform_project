import Image from "next/image";
import Link from "next/link";

interface RezeptHeaderProps {
  id: number;
  titel: string;
  beschreibung: string;
  imgUrl: string;
}

const RezeptHeader: React.FC<RezeptHeaderProps> = ({
  id,
  titel,
  beschreibung,
  imgUrl,
}) => {
  return (
    <Link href={`/rezept/${id}`}>
      <div className="card bg-base-100 w-96 shadow-xl hover:scale-105 hover:bg-gray-100">
        <div className="card-body">
          <h2 className="card-title">{titel}</h2>
          <p>{beschreibung}</p>
        </div>
        <figure>
          <img
            src={imgUrl??"https://hfvdkcyyawywsshrwtjx.supabase.co/storage/v1/object/public/rezeptImg/images/default_image.jpg"}
            alt="RezeptBild"
          />
        </figure>
      </div>
    </Link>
  );
};

export default RezeptHeader;
