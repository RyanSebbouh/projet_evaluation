function Stats({ cookies, cps, cpm, multiplicateur, productionAuto }) {
  return (
    <div className="stats">
      <h2>Statistiques</h2>
      <p>gateaux : {cookies}</p>
      <p>Production automatique : {productionAuto} / seconde</p>
      <p>Multiplicateur : x{multiplicateur}</p>
      <p>gateaux par seconde : {cps.toFixed(2)}</p>
      <p>gateaux par minute : {cpm.toFixed(2)}</p>
    </div>
  );
}

export default Stats;