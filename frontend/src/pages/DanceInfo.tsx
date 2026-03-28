import { useParams } from "react-router-dom";
import { danceInfo } from "../data/danceInfo";

const DanceInfo = () => {
  const { danceName } = useParams();
  const data = danceName ? danceInfo[danceName] : null;

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <h2 className="text-2xl font-bold">Dance information not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-8 py-16 bg-[#fff4e6]">
      <h1 className="text-4xl font-bold mb-2">{data.name}</h1>
      <p className="text-orange-600 font-medium mb-6">
        Origin: {data.origin}
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3">History</h2>
        <p className="text-gray-700 leading-relaxed">{data.history}</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Prominent Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.artists.map((artist, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-6 flex gap-4"
            >
              <img
                src={artist.image}
                alt={artist.name}
                className="w-32 h-32 rounded-lg object-cover"
              />
              <div>
                <h3 className="text-lg font-bold">{artist.name}</h3>
                <p className="text-gray-600 text-sm">{artist.description}</p>
                <p className="text-gray-700 text-sm mt-2">
                  <strong>Birth:</strong> {artist.birth}
                </p>
                <div className="mt-2">
                  <p className="text-gray-700 text-sm font-semibold">
                    Achievements & Awards:
                  </p>
                  <ul className="text-gray-600 text-sm list-disc list-inside">
                    {artist.achievements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DanceInfo;
