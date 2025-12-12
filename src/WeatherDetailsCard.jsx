function WeatherDetailsCard({ data }) {
  return (
    <div className="card p-3 mt-3">
      <p><strong>Humidity:</strong> {data.main.humidity}%</p>
      <p><strong>Wind Speed:</strong> {data.wind.speed} m/s</p>
      <p><strong>Feels Like:</strong> {data.main.feels_like}°C</p>
      <p><strong>Min:</strong> {data.main.temp_min}°C | <strong>Max:</strong> {data.main.temp_max}°C</p>
    </div>
  );
}

export default WeatherDetailsCard;
