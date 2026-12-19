export const PoolFeeExample = () => {
  const [volume, setVolume] = useState("1000");
  const [ownership, setOwnership] = useState(10);
  const [creatorBps, setCreatorBps] = useState(5);
  // Creator fee (bps) → AMM config index for the 0.25% trade tier in /main/cpmm-config.
  const configs = { 5: 0, 55: 8, 75: 9, 100: 11, 125: 20, 175: 24 };
  const config = configs[creatorBps];
  const creatorRate = (creatorBps / 100).toFixed(2) + "%";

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
  const tradeFee = input * 0.0025;
  const lpFees = tradeFee * 0.84;
  const creatorFee = input * creatorBps / 10000;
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
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 16 }}>
        <label style={{ display: "grid", gap: 6 }}>
          Swap volume (USD)
          <input type="text" inputMode="decimal" value={formatVolume(volume)} onChange={updateVolume} style={{ ...inputStyle, border: "1px solid rgba(127,127,127,.5)", borderRadius: 6, padding: 8, background: "transparent" }} />
          {Number(volume) > 1e12 && <span>Volume capped at $1 trillion.</span>}
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          Your share of liquidity ({ownership}%)
          <input type="range" min="0" max="100" step="1" value={ownership} onChange={(e) => setOwnership(Number(e.target.value))} style={inputStyle} />
        </label>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        <label style={{ display: "grid", gap: 6 }}>
          Creator fee ({creatorRate} · {creatorBps} bps)
          <input type="range" min="0" max="175" step="5" list="cpmm-creator-rates" value={creatorBps} aria-label="Creator fee" aria-valuetext={creatorRate + " (" + creatorBps + " basis points)"} onChange={(e) => setCreatorBps(Number(e.target.value))} style={inputStyle} />
        </label>
        <datalist id="cpmm-creator-rates">
          {Object.keys(configs).map((bps) => <option key={bps} value={bps} />)}
        </datalist>
        <div style={detail} role="status">
          {creatorBps === 0 ? "Creator fees are off." : config !== undefined
            ? "AMM config #" + config + " pairs this creator fee with a 0.25% trading fee."
            : "Example only. No 0.25% trading fee configuration offers this creator fee."}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" style={{ display: "grid", gap: 12 }}>
        <div style={row}>
          <div>Liquidity providers<div style={detail}>Your share of LP fees is {money(lpFees * ownership / 100)}.</div></div>
          <strong>{money(lpFees)}</strong>
        </div>
        <div style={row}>
          <div>Pool creator{creatorBps > 0 && <div style={detail}>{money(creatorFee)} gross less {money(collectionShare)} at collection.</div>}</div>
          <strong>{money(creatorFee - collectionShare)}</strong>
        </div>
        <div style={row}>
          <div>Protocol and fund<div style={detail}>Protocol {money(tradeFee * 0.12 + collectionShare)} · Fund {money(tradeFee * 0.04)}</div></div>
          <strong>{money(tradeFee * 0.16 + collectionShare)}</strong>
        </div>
        <div style={row}><strong>Total fees paid by traders</strong><strong>{money(tradeFee + creatorFee)}</strong></div>
      </div>
      <div style={detail}>This example uses a 0.25% trading fee and the standard 5% protocol share of creator fees at collection. Actual pool settings can differ.</div>
    </div>
  );
};
