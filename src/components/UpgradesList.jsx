function UpgradesList({
  ameliorations,
  getUpgradeCost,
  onBuyUpgrade,
  multiplierCost,
  onBuyMultiplier,
  multiplierLevel,
}) {
  return (
    <div className="upgrades">
      <h2>Améliorations</h2>

      <ul>
        {ameliorations.map((up) => (
          <li key={up.id}>
            <strong>{up.name}</strong> (x{up.count})<br />
            Bonus : +{up.bonus} /s<br />
            Coût : {getUpgradeCost(up)} gateaux<br />
            <button onClick={() => onBuyUpgrade(up.id)}>Acheter</button>
          </li>
        ))}
      </ul>

      <h2>Multiplicateur</h2>
      <p>Niveau actuel : {multiplierLevel}</p>
      <p>Coût : {multiplierCost} gateaux</p>
      <button onClick={onBuyMultiplier}>Acheter un multiplicateur</button>
    </div>
  );
}

export default UpgradesList;