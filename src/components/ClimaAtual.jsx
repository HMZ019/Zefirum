function ClimaAtual({ atual }) {
  return (
    <section>
      <h2>Agora</h2>
      <p className="temperatura">{Math.round(atual.temperature_2m)}°C</p>
      <ul>
        <li>Sensação térmica: {Math.round(atual.apparent_temperature)}°C</li>
        <li>Umidade: {atual.relative_humidity_2m}%</li>
        <li>Vento: {Math.round(atual.wind_speed_10m)} km/h</li>
        <li>Chance de chuva: {atual.precipitation_probability}%</li>
      </ul>
    </section>
  )
}

export default ClimaAtual
