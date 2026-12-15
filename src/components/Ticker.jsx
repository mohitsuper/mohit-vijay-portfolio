export default function Ticker() {
  const tickerText = <>WEDDING BTS <b>✳</b> FUNNY MOMENTS <b>✳</b> CANDID STORIES <b>✳</b> CRAZY SHOOTS <b>✳</b></>;

  return <div className="ticker">
    <div className="ticker-track">
      <span>{tickerText}</span>
      <span aria-hidden="true">{tickerText}</span>
    </div>
  </div>;
}