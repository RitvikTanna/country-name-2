function CountryCard({ country }) {
  return (
    <div className="bg-gray-800 text-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">

      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">
          {country.name.common}
        </h2>

        <p>
          <span className="font-semibold">Capital:</span>{" "}
          {country.capital?.[0]}
        </p>

        <p>
          <span className="font-semibold">Population:</span>{" "}
          {country.population}
        </p>

        <p>
          <span className="font-semibold">Region:</span>{" "}
          {country.region}
        </p>
      </div>
    </div>
  );
}

export default CountryCard;