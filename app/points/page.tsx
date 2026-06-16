"use client";

import { useMemo, useState } from "react";

type DucklingTier = "none" | "common" | "legendary" | "mythic" | "tripleMythic";

const ducklingOptions: Array<{ value: DucklingTier; label: string }> = [
  { value: "none", label: "None" },
  { value: "common", label: "10+ Common" },
  { value: "legendary", label: "Legendary" },
  { value: "mythic", label: "Mythic" },
  { value: "tripleMythic", label: "3x Mythic" },
];

function trimNumber(value: number) {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}

function streakMultiplierForDay(
  day: number,
  multipliers: { early: number; middle: number; late: number },
) {
  if (day <= 2) {
    return multipliers.early;
  }

  if (day <= 9) {
    return multipliers.middle;
  }

  return multipliers.late;
}

function NumberControl({
  label,
  max,
  min,
  onChange,
  step,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step: number;
  value: number;
}) {
  return (
    <label className="control">
      <span>{label}</span>
      <div className="controlInputs">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <input
          className="numberInput"
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
    </label>
  );
}

export default function PointsPage() {
  const [basePoints, setBasePoints] = useState(100);
  const [earlyStreak, setEarlyStreak] = useState(0.5);
  const [middleStreak, setMiddleStreak] = useState(1);
  const [lateStreak, setLateStreak] = useState(1.5);
  const [commonBonus, setCommonBonus] = useState(0.1);
  const [legendaryBonus, setLegendaryBonus] = useState(0.25);
  const [mythicBonus, setMythicBonus] = useState(0.5);
  const [tripleMythicBonus, setTripleMythicBonus] = useState(2);
  const [currentStreakDay, setCurrentStreakDay] = useState(1);
  const [ducklingTier, setDucklingTier] = useState<DucklingTier>("none");
  const [daysToProject, setDaysToProject] = useState(30);

  const ducklingBonuses: Record<DucklingTier, number> = {
    none: 0,
    common: commonBonus,
    legendary: legendaryBonus,
    mythic: mythicBonus,
    tripleMythic: tripleMythicBonus,
  };

  const currentStreakMultiplier = streakMultiplierForDay(
    currentStreakDay,
    {
      early: earlyStreak,
      middle: middleStreak,
      late: lateStreak,
    },
  );
  const ducklingMultiplier = 1 + ducklingBonuses[ducklingTier];
  const pointsThisCheckIn = basePoints * currentStreakMultiplier * ducklingMultiplier;

  const projectedTotal = useMemo(() => {
    const multipliers = {
      early: earlyStreak,
      middle: middleStreak,
      late: lateStreak,
    };

    return Array.from({ length: daysToProject }, (_, index) => {
      const day = currentStreakDay + index;
      return (
        basePoints *
        streakMultiplierForDay(day, multipliers) *
        ducklingMultiplier
      );
    }).reduce((total, points) => total + points, 0);
  }, [
    basePoints,
    currentStreakDay,
    daysToProject,
    ducklingMultiplier,
    earlyStreak,
    middleStreak,
    lateStreak,
  ]);

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Points simulator</p>
        <h1>Check-in boosts</h1>
        <p className="intro">
          Tune streak and duckling boosts to preview the next check-in and the
          projected points over time.
        </p>
      </section>

      <section className="simulator" aria-label="Points and boosts simulator">
        <div className="panel">
          <div className="panelHeader">
            <p className="eyebrow">Inputs</p>
            <h2>Boost controls</h2>
          </div>

          <NumberControl
            label="Base points per check-in"
            min={0}
            max={1000}
            step={10}
            value={basePoints}
            onChange={setBasePoints}
          />

          <div className="group">
            <p className="eyebrow">Streak multiplier</p>
            <NumberControl
              label="Day 1-2"
              min={0}
              max={5}
              step={0.05}
              value={earlyStreak}
              onChange={setEarlyStreak}
            />
            <NumberControl
              label="Day 3-9"
              min={0}
              max={5}
              step={0.05}
              value={middleStreak}
              onChange={setMiddleStreak}
            />
            <NumberControl
              label="Day 10+"
              min={0}
              max={5}
              step={0.05}
              value={lateStreak}
              onChange={setLateStreak}
            />
          </div>

          <div className="group">
            <p className="eyebrow">Duckling bonus</p>
            <NumberControl
              label="10+ Common"
              min={0}
              max={3}
              step={0.05}
              value={commonBonus}
              onChange={setCommonBonus}
            />
            <NumberControl
              label="Legendary"
              min={0}
              max={3}
              step={0.05}
              value={legendaryBonus}
              onChange={setLegendaryBonus}
            />
            <NumberControl
              label="Mythic"
              min={0}
              max={3}
              step={0.05}
              value={mythicBonus}
              onChange={setMythicBonus}
            />
            <NumberControl
              label="3x Mythic"
              min={0}
              max={3}
              step={0.05}
              value={tripleMythicBonus}
              onChange={setTripleMythicBonus}
            />
          </div>

          <NumberControl
            label="Current streak day"
            min={1}
            max={30}
            step={1}
            value={currentStreakDay}
            onChange={setCurrentStreakDay}
          />

          <label className="control">
            <span>Duckling tier</span>
            <select
              value={ducklingTier}
              onChange={(event) =>
                setDucklingTier(event.target.value as DucklingTier)
              }
            >
              {ducklingOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <NumberControl
            label="How many days"
            min={1}
            max={365}
            step={1}
            value={daysToProject}
            onChange={setDaysToProject}
          />
        </div>

        <div className="stats" aria-live="polite">
          <article className="statCard">
            <p className="eyebrow">Points this check-in</p>
            <strong>{trimNumber(pointsThisCheckIn)}</strong>
            <span>Base x streak x duckling</span>
          </article>

          <article className="statCard">
            <p className="eyebrow">Total after {daysToProject} days</p>
            <strong>{trimNumber(projectedTotal)}</strong>
            <span>Starting from streak day {currentStreakDay}</span>
          </article>

          <article className="statCard">
            <p className="eyebrow">Multiplier breakdown</p>
            <strong>
              {trimNumber(currentStreakMultiplier)}x {trimNumber(ducklingMultiplier)}x
            </strong>
            <span>
              Streak x duckling ={" "}
              {trimNumber(currentStreakMultiplier * ducklingMultiplier)}x
            </span>
          </article>
        </div>
      </section>

      <style jsx>{`
        .page {
          --ink: #010f22;
          --muted: #8a93a0;
          --hairline: #e4e9ee;
          --paper: #f7fbfe;
          --cyan: #5bc8f5;
          --cyan-wash: #eaf7fe;
          --surface: #ffffff;

          min-height: 100vh;
          padding: 64px;
          color: var(--ink);
          background:
            radial-gradient(circle at top right, var(--cyan-wash), transparent 34rem),
            var(--paper);
          font-family:
            "ABC Oracle Variable", var(--font-ui), "Space Grotesk", sans-serif;
        }

        .hero {
          max-width: 720px;
          margin-bottom: 34px;
        }

        .eyebrow {
          margin: 0 0 10px;
          color: var(--muted);
          font-family:
            "ABC Oracle Mono", var(--font-mono), "Space Mono", monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          line-height: 1;
          text-transform: uppercase;
        }

        h1,
        h2 {
          margin: 0;
          font-family:
            "ABC Oracle Variable", var(--font-display), "Space Grotesk",
            sans-serif;
          font-weight: 500;
          letter-spacing: -0.04em;
        }

        h1 {
          font-size: clamp(48px, 8vw, 92px);
          line-height: 0.92;
        }

        h2 {
          font-size: 30px;
          line-height: 1;
        }

        .intro {
          max-width: 560px;
          margin: 22px 0 0;
          color: var(--ink);
          font-size: 18px;
          line-height: 1.5;
        }

        .simulator {
          display: grid;
          grid-template-columns: minmax(320px, 0.95fr) minmax(360px, 1.05fr);
          gap: 24px;
          align-items: start;
        }

        .panel,
        .statCard {
          border: 1px solid var(--hairline);
          border-radius: 10px;
          background: var(--surface);
          box-shadow: 0 24px 70px rgba(1, 15, 34, 0.06);
        }

        .panel {
          padding: 28px;
        }

        .panelHeader {
          margin-bottom: 28px;
        }

        .group {
          margin: 28px 0;
          padding-top: 24px;
          border-top: 1px solid var(--hairline);
        }

        .control {
          display: grid;
          gap: 10px;
          margin-top: 18px;
          color: var(--ink);
          font-family:
            "ABC Oracle Mono", var(--font-mono), "Space Mono", monospace;
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .controlInputs {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 96px;
          gap: 12px;
          align-items: center;
        }

        input,
        select {
          width: 100%;
          color: var(--ink);
          font: inherit;
        }

        input[type="range"] {
          accent-color: var(--cyan);
        }

        .numberInput,
        select {
          min-height: 42px;
          border: 1px solid var(--hairline);
          border-radius: 8px;
          background: var(--paper);
          padding: 0 12px;
        }

        select {
          appearance: none;
          background:
            linear-gradient(45deg, transparent 50%, var(--ink) 50%),
            linear-gradient(135deg, var(--ink) 50%, transparent 50%),
            var(--paper);
          background-position:
            calc(100% - 18px) 18px,
            calc(100% - 13px) 18px,
            0 0;
          background-repeat: no-repeat;
          background-size:
            5px 5px,
            5px 5px,
            100%;
        }

        .stats {
          display: grid;
          gap: 18px;
        }

        .statCard {
          position: relative;
          overflow: hidden;
          padding: 30px;
        }

        .statCard::before {
          position: absolute;
          inset: 0 0 auto;
          height: 5px;
          background: var(--cyan);
          content: "";
        }

        .statCard strong {
          display: block;
          margin-top: 16px;
          color: var(--ink);
          font-family:
            "ABC Oracle Mono", var(--font-mono), "Space Mono", monospace;
          font-size: 48px;
          font-weight: 500;
          letter-spacing: -0.08em;
          line-height: 1;
        }

        .statCard span {
          display: block;
          margin-top: 16px;
          color: var(--muted);
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .page {
            padding: 36px 18px;
          }

          .simulator {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
