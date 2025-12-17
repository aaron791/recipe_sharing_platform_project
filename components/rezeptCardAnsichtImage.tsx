import Image from "next/image";

interface RezeptHeaderProps {
  titel: string;
  imageUrl: string;
  beschreibung: string;
}

const RezeptHeader: React.FC<RezeptHeaderProps> = ({
  titel,
  imageUrl,
  beschreibung,
}) => {
  return (
    <div className="mb-4">
      <h1 className="text-4xl font-bold mb-4">{titel}</h1>
      <Image
        src={imageUrl}
        alt={titel}
        width={600}
        height={400}
        className="w-full h-96 object-cover mb-4"
      />
      <p className="text-gray-700 mb-4">{beschreibung}</p>
    </div>
  );
};

export default RezeptHeader;
