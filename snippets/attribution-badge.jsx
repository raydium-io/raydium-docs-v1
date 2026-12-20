export const AttributionBadge = () => {
  const lines = ["Powered by Raydium", "Integrated with Raydium", "Liquidity via Raydium"];
  const [line, setLine] = useState(lines[0]);
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState("");
  const html = `<span style="display:inline-flex;align-items:center;gap:13px;font-weight:500">
  <img src="raydium-icon.png" width="26" alt="" />
  ${line}
</span>`;

  const copy = async (value, message) => {
    try {
      await navigator.clipboard.writeText(value);
      setManualCopy("");
      setStatus(message);
    } catch {
      setManualCopy(value);
      setStatus("Select and copy the text below.");
    }
  };

  return (
    <div className="not-prose text-sm">
      <fieldset className="m-0 grid gap-1 border-0 p-0">
        <legend className="mb-2 font-semibold">Attribution line</legend>
        {lines.map((text) => (
          <label key={text} className="flex cursor-pointer items-center gap-3 py-1.5">
            <input
              type="radio"
              name="raydium-attribution"
              value={text}
              checked={line === text}
              onChange={() => {
                setLine(text);
                setStatus("");
                setManualCopy("");
              }}
            />
            {text}
          </label>
        ))}
      </fieldset>
      <div className="my-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        {["dark", "light"].map((theme) => (
          <div key={theme} className={theme === "dark"
            ? "rounded-xl bg-[#0B1022] text-[#ECF5FF]"
            : "rounded-xl bg-[#F1F1F2] text-[#131A35]"}>
            <div className="flex min-h-24 items-center justify-center gap-[13px] p-4 text-base font-medium">
              <img src="/images/brand-kit/raydium-icon.png" width="26" className="w-[26px] shrink-0" alt="" />
              {line}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-lg border border-current px-3 py-2 font-medium" onClick={() => copy(line, "Attribution copied.")}>
          Copy text
        </button>
        <button type="button" className="rounded-lg border border-current px-3 py-2 font-medium" onClick={() => copy(html, "Badge HTML copied.")}>
          Copy badge HTML
        </button>
        <span role="status">{status}</span>
      </div>
      {manualCopy && (
        <textarea
          className="mt-3 w-full rounded-lg border bg-transparent p-3"
          aria-label="Text to copy"
          readOnly
          value={manualCopy}
          rows={manualCopy === line ? 1 : 5}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  );
};
