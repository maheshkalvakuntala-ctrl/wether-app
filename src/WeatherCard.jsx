function WeatherCard({ data }) {
  return (
    <div className="card p-3 mt-4">
      <h2>{data.name}, {data.sys.country}</h2>
      <h3>{data.main.temp}°C</h3>
      <p>{data.weather[0].description}</p>
    </div>
  );
}

export default WeatherCard;
