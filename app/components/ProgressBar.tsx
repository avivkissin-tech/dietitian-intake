'use client';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: Props) {
  return (
    <div>
      <div className="bar" aria-hidden="true">
        <span style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }} />
      </div>
      <p className="count" aria-live="polite">{currentStep + 1} מתוך {totalSteps}</p>
    </div>
  );
}
