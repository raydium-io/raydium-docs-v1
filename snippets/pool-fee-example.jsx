export const PoolFeeExample = () => {
  const [volume, setVolume] = useState("1000");
  const [ownership, setOwnership] = useState(10);
  const [tradeRate, setTradeRate] = useState(2500);
  const [preferredCreatorRate, setPreferredCreatorRate] = useState(500);
  const [includeCreator, setIncludeCreator] = useState(true);

  // /main/cpmm-config, 2026-12-19. Trade rate → [creator rate, config index] pairs.
  // Both rates use the API's millionths so fractional basis points stay exact.
  const tiers = {
    50: [[14950, 16]],
    300: [[9700, 13]],
    2000: [[11100, 22], [19000, 21], [20500, 25], [21053, 23]],
    2500: [[500, 0], [5500, 8], [7500, 9], [10000, 11], [12500, 20], [17500, 24]],
    3000: [[500, 5], [12000, 12]],
    3500: [[6500, 19]],
    4000: [[8500, 17]],
    5000: [[500, 4], [4000, 10], [7500, 15]],
    7000: [[8000, 18]],
    7500: [[5000, 14]],
    10000: [[500, 1]],
    15000: [[500, 6]],
    20000: [[500, 2]],
    25000: [[500, 7]],
    40000: [[500, 3]],
  };
  const tradeRates = Object.keys(tiers).map(Number);
  // Give adjacent rates equal space on the slider, including 205 and 210.53 bps.
  const creatorRates = [...new Set(Object.values(tiers).flat().map(([rate]) => rate))].sort((a, b) => a - b);
  const choices = tiers[tradeRate];
  // Remember the user's choice across tiers and snap to the closest supported rate.
  const closestChoice = (rate) => choices.reduce((best, option) =>
    Math.abs(option[0] - rate) < Math.abs(best[0] - rate) ? option : best
  );
  const selected = closestChoice(preferredCreatorRate);
  const [creatorRate, config] = selected;
  const stepCreator = (event) => {
    const forward = ["ArrowRight", "ArrowUp", "PageUp"].includes(event.key);
    if (!forward && !["ArrowLeft", "ArrowDown", "PageDown"].includes(event.key)) return;
    event.preventDefault();
    const next = choices[choices.indexOf(selected) + (forward ? 1 : -1)];
    if (next) setPreferredCreatorRate(next[0]);
  };
  const rateLabel = (rate) => (rate / 10000).toLocaleString("en-US", {
    minimumFractionDigits: 2, maximumFractionDigits: 4,
  }) + "% · " + rate / 100 + " bps";

  const formatVolume = (value) => {
    const [whole, fraction] = value.split(".");
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return fraction === undefined ? grouped : grouped + "." + fraction;
  };
  const updateVolume = (event) => {
    const field = event.currentTarget;
    const raw = field.value.replace(/,/g, "");
    if (!/^\d*\.?\d*$/.test(raw)) return;
    const next = raw.replace(/^\./, "0.").replace(/^0+(?=\d)/, "");
    const formatted = formatVolume(next);

    // Keep the same digits to the right of the caret when commas move.
    let remaining = field.value.slice(field.selectionStart).replace(/,/g, "").length;
    let caret = formatted.length;
    while (caret > 0 && remaining > 0) {
      if (formatted[--caret] !== ",") remaining--;
    }
    if (event.nativeEvent.inputType === "deleteContentBackward" && formatted[caret - 1] === ",") caret--;
    field.value = formatted;
    field.setSelectionRange(caret, caret);
    setVolume(next);
  };

  const input = Math.min(1e12, Number(volume));
  const tradeFee = input * tradeRate / 1000000;
  const lpFees = tradeFee * 0.84;
  const creatorFee = includeCreator ? input * creatorRate / 1000000 : 0;
  const collectionShare = creatorFee * 0.05;
  const money = (amount) => amount.toLocaleString("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 4,
  });
  const inputStyle = { width: "100%", boxSizing: "border-box", color: "inherit", font: "inherit", accentColor: "#8c6eff" };
  const row = { display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", borderTop: "1px solid rgba(127,127,127,.3)", paddingTop: 10 };
  const detail = { fontSize: 14, lineHeight: 1.5, marginTop: 3 };

  return (
    <div className="not-prose" style={{ border: "1px solid rgba(127,127,127,.4)", borderRadius: 12, padding: 16, display: "grid", gap: 16, fontVariantNumeric: "tabular-nums" }}>
      <strong>CPMM fee calculator</strong>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(220px, 45%)), 1fr))", gap: 16 }}>
        <label style={{ display: "grid", gap: 6 }}>
          Swap volume (USD)
          <input type="text" inputMode="decimal" value={formatVolume(volume)} onChange={updateVolume} style={{ ...inputStyle, border: "1px solid rgba(127,127,127,.5)", borderRadius: 6, padding: 8, background: "transparent" }} />
          {Number(volume) > 1e12 && <span>Volume capped at $1 trillion.</span>}
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          Your share of liquidity ({ownership}%)
          <input type="range" min="0" max="100" step="1" value={ownership} onChange={(e) => setOwnership(Number(e.target.value))} style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          Trading fee
          <strong>{rateLabel(tradeRate)}</strong>
          <input type="range" min="0" max={tradeRates.length - 1} step="1" list="cpmm-trade-rates"
            value={tradeRates.indexOf(tradeRate)} aria-label="Trading fee" aria-valuetext={rateLabel(tradeRate)}
            onChange={(e) => setTradeRate(tradeRates[Number(e.target.value)])} style={inputStyle} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          Creator fee
          <strong>{includeCreator ? rateLabel(creatorRate) : "Off"}</strong>
          <input type="range" min="0" max={creatorRates.length - 1} step="1" list="cpmm-creator-rates"
            value={includeCreator ? creatorRates.indexOf(creatorRate) : 0} disabled={!includeCreator || choices.length === 1}
            aria-label="Creator fee" aria-valuetext={includeCreator ? rateLabel(creatorRate) : "Off"}
            onKeyDown={stepCreator} onChange={(e) => setPreferredCreatorRate(closestChoice(creatorRates[Number(e.target.value)])[0])} style={inputStyle} />
        </label>
      </div>
      <datalist id="cpmm-trade-rates">
        {tradeRates.map((rate, i) => <option key={rate} value={i} />)}
      </datalist>
      <datalist id="cpmm-creator-rates">
        {choices.map(([rate]) => <option key={rate} value={creatorRates.indexOf(rate)} />)}
      </datalist>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" checked={includeCreator} onChange={(e) => setIncludeCreator(e.target.checked)} style={{ accentColor: "#8c6eff" }} />
          Include creator fee
        </label>
        <span style={detail} role="status">
          AMM config #{config} · {!includeCreator ? "Creator fees are off" : choices.length === 1
            ? "Fixed creator fee for this tier" : choices.length + " creator fee options for this tier"}
        </span>
      </div>
      <div aria-live="polite" aria-atomic="true" style={{ display: "grid", gap: 12 }}>
        <div style={row}>
          <div>Liquidity providers<div style={detail}>Your share of LP fees is {money(lpFees * ownership / 100)}.</div></div>
          <strong>{money(lpFees)}</strong>
        </div>
        <div style={row}>
          <div>Pool creator{includeCreator && <div style={detail}>{money(creatorFee)} gross less {money(collectionShare)} at collection.</div>}</div>
          <strong>{money(creatorFee - collectionShare)}</strong>
        </div>
        <div style={row}>
          <div>Protocol and fund<div style={detail}>Protocol {money(tradeFee * 0.12 + collectionShare)} · Fund {money(tradeFee * 0.04)}</div></div>
          <strong>{money(tradeFee * 0.16 + collectionShare)}</strong>
        </div>
        <div style={row}><strong>Total fees paid by traders</strong><strong>{money(tradeFee + creatorFee)}</strong></div>
      </div>
      <div style={detail}>This example assumes fees are charged on the swap input and the protocol receives 5% of creator fees at collection. Actual pool settings can differ.</div>
    </div>
  );
};
