import { useParams } from "react-router-dom";

export default function CropDetails() {
  const { id } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold">Crop Details</h2>
      <p className="text-gray-600 mt-2">Crop ID: {id}</p>
      <p className="mt-4">
        This will be a private route. Interest form + received interest table will be here.
      </p>
    </div>
  );
}
