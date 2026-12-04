import campaign from '../data/faultCampaign.json';

const depthNames = {
  stem_early: 'Stem and early layers',
  middle: 'Middle layers',
  late: 'Late layers',
  last_block: 'Last block',
  head_only: 'Classifier',
};
const propagationNames = {
  masked: 'Masked',
  attenuated: 'Attenuated',
  neutral: 'Neutral',
  amplified: 'Amplified',
  single_point: 'Single point',
  head_only: 'Classifier only',
};
const percent = (rate) => rate === 0 ? '0%' : `${(rate * 100).toFixed(2)}%`;
const number = new Intl.NumberFormat('en-US');
const signRate = ({ signTrials, signHarm }) => signHarm / (signTrials * campaign.cleanCorrect);
const baselinePercent = (rate) => `${(rate * 100).toFixed(3)}%`;
const randomRateCleanCorrect = campaign.randomFlipRateAll * campaign.images / campaign.cleanCorrect;
const earlySignRate = signRate(campaign.buckets.find(({ depth }) => depth === 'stem_early'));
const earlyToRandomRatio = Math.round(earlySignRate / randomRateCleanCorrect / 5) * 5;

export function FaultMetrics({ detail = false }) {
  const rows = detail ? campaign.buckets : campaign.buckets.filter(({ depth }) => ['stem_early', 'middle', 'head_only'].includes(depth));
  const maxRate = Math.max(...rows.map(signRate));

  return (
    <div className="fault-panel">
      {!detail && <p className="panel-caption">INT8 sign-bit flips</p>}
      <dl className={detail ? 'fault-bars' : 'fault-metrics'}>
        {rows.map((bucket) => (
          <div key={bucket.depth}>
            <dt>
              {depthNames[bucket.depth]}
              {detail && <span className="fault-count">{number.format(bucket.signTrials)} sign-bit trials · {number.format(bucket.trials)} all-bit trials</span>}
            </dt>
            <dd className="stat-value">
              {percent(signRate(bucket))}
              {detail && (
                <span className="fault-track" aria-hidden="true">
                  <span style={{ width: `${signRate(bucket) / maxRate * 100}%` }} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {detail ? (
        <p className="fault-unit">
          <strong>Random single-bit flips across all stored weight bits:</strong> {baselinePercent(campaign.randomFlipRateAll)} of image evaluations went from correct to wrong ({baselinePercent(randomRateCleanCorrect)} among the {campaign.cleanCorrect} clean-correct images). Early-layer sign-bit flips were roughly {earlyToRandomRatio}× the random rate.
        </p>
      ) : <p className="fault-unit">Share of correct predictions that flipped to wrong</p>}
    </div>
  );
}

export function FaultPropagation() {
  const categories = Object.keys(propagationNames);
  const bytes = Math.ceil(campaign.earlyWeights / campaign.bits);

  return (
    <>
      <figure className="detail-feature propagation">
        <h2>How errors propagate</h2>
        <p>Labels compare relative L2 activation error at the first affected boundary and the last captured block boundary, across 19 capture points. Errors are masked if they disappear, amplified above 1.5×, and attenuated below 1/1.5×. A single point has no later boundary to compare.</p>
        <table className="propagation-table">
          <caption>Share of all image evaluations within each depth group, across all bit positions</caption>
          <thead>
            <tr>
              <th scope="col">Fault location</th>
              <th scope="col">Distribution</th>
            </tr>
          </thead>
          <tbody>
            {campaign.buckets.map(({ depth, trials, propagation }) => (
              <tr key={depth}>
                <th scope="row">{depthNames[depth]}</th>
                <td>
                  <div className="propagation-bar" aria-hidden="true">
                    {categories.map((label) => (
                      <span key={label} data-label={label} style={{ flexGrow: propagation[label] }} />
                    ))}
                  </div>
                  <ul className="propagation-labels">
                    {categories.filter((label) => propagation[label] > 0).map((label) => (
                      <li key={label}>
                        <span aria-hidden="true" data-label={label} />
                        {propagationNames[label]} {percent(propagation[label] / (trials * campaign.images))}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
      <section className="detail-feature">
        <h2>Early-layer protection budget</h2>
        <p>Protecting the sign bit of each of the {number.format(campaign.earlyWeights)} stem and early-layer weights covers {percent(campaign.earlyWeights / (campaign.totalWeightBytes * campaign.bits))} of all stored weight bits. One extra bit per protected weight would pack into {number.format(bytes)} bytes, or {percent(bytes / campaign.totalWeightBytes)} of the {number.format(campaign.totalWeightBytes)} INT8 weight bytes. This is a storage budget for one added bit per weight. A protection scheme would have its own overhead and needs validation.</p>
      </section>
    </>
  );
}

const owellNodes = ['SwiftUI app', 'Go backend', 'ESP32-S3'];

export function OwellArchitecture({ descriptions }) {
  return (
    <figure className="architecture">
      <ol className={`architecture-nodes${descriptions ? '' : ' architecture-compact'}`} aria-label="Owell system architecture">
        {owellNodes.map((label, index) => (
          <li className="architecture-node" key={label}>
            <div className="architecture-copy">
              <strong>{label}</strong>
              {descriptions && <p>{descriptions[index]}</p>}
            </div>
            {index < owellNodes.length - 1 && <span className="architecture-connection" aria-hidden="true">⇄</span>}
          </li>
        ))}
      </ol>
      <figcaption>Programs and manual commands go to the device. Valve on/off state comes back.</figcaption>
    </figure>
  );
}

const x = (z) => 55 + (z + 3) * 60;
const y = (score) => 175 - score * 1.45;
const prototypeHrv = (z) => Math.max(10, 100 * 2.71828 ** (-0.5 * (z - 0.5) ** 2));
const curve = Array.from({ length: 61 }, (_, index) => {
  const z = -3 + index / 10;
  return `${x(z)},${y(prototypeHrv(z))}`;
}).join(' ');
const tiers = [
  [-3, -1, 10],
  [-1, -0.5, 60],
  [-0.5, 1, 85],
  [1, 2, 100],
  [2, 3, 10],
];

export function RecoveryMath() {
  return (
    <section className="detail-feature recovery-math">
      <h2>Scoring math</h2>
      <div className="formula">
        <p><strong>RHR z-score</strong> = clamp((today’s RHR − 28-day mean) / max(28-day SD, 1 bpm), −3, 3)</p>
        <p><strong>RHR component</strong> = clamp(70 − 15 × RHR z-score, 0, 100)</p>
        <p><strong>Recovery score</strong> = clamp(round(0.50 × HRV component + 0.25 × wake Body Battery + 0.25 × RHR component), 0, 100)</p>
      </div>
      <p>The early fallback was approximately clamp(100 × exp(−0.5 × (z − 0.5)²), 10, 100). Its input was fixed at z = 1. The later prototype computes z from log morning RMSSD against up to 28 days of prior measurements, using a minimum standard deviation of 0.10 and a z-score range of −3 to +3.</p>
      <figure className="recovery-chart">
        <svg viewBox="0 0 447 224" role="img" aria-label="HRV score components. The historical bell curve peaks at z equals 0.5. Later scores are 10 below minus 1, 60 from minus 1 to minus 0.5, 85 from minus 0.5 through 1, 100 above 1 through 2, and 10 above 2.">
          {[0, 25, 50, 75, 100].map((tick) => (
            <g key={tick}>
              <line x1={x(-3)} y1={y(tick)} x2={x(3)} y2={y(tick)} className="chart-grid" />
              <text x="45" y={y(tick) + 4} textAnchor="end">{tick}</text>
            </g>
          ))}
          {[-3, -2, -1, 0, 1, 2, 3].map((tick) => <text key={tick} x={x(tick)} y="194" textAnchor="middle">{tick}</text>)}
          <text x="55" y="19">HRV component</text>
          <text x="235" y="216" textAnchor="middle">HRV z-score</text>
          <polyline points={curve} className="historical-curve" />
          {tiers.map(([start, end, score]) => (
            <line key={start} x1={x(start)} y1={y(score)} x2={x(end)} y2={y(score)} className="current-curve" />
          ))}
        </svg>
        <figcaption>Dashed: historical fallback formula, swept across z for illustration. Solid: later live-RMSSD tiers before the low-Body-Battery cap. The last tier includes the safeguard for z above 2.</figcaption>
      </figure>
      <p>Before weighting, low HRV (component ≤ 20) with unusually low RHR (z ≤ −1) sets the RHR component to 10. Wake Body Battery below 25 caps the HRV component at 75.</p>
    </section>
  );
}
