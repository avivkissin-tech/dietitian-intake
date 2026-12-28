'use client';
import { IntakeFormData, ACTIVITY_TYPES } from '@/app/types/form';

interface Props {
  data: IntakeFormData;
  onChange: (section: keyof IntakeFormData, field: string, value: string | string[]) => void;
}

const ACTIVITY_LEVELS = [
  { value: 'יושבני', label: 'יושבני', desc: 'בעיקר ישיבה, ללא פעילות מסודרת' },
  { value: 'קל', label: 'קל', desc: '1-2 פעמים בשבוע' },
  { value: 'מתון', label: 'מתון', desc: '3-4 פעמים בשבוע' },
  { value: 'פעיל', label: 'פעיל', desc: '5+ פעמים בשבוע' },
  { value: 'פעיל מאוד', label: 'פעיל מאוד', desc: 'ספורטאי / אימונים יומיים' },
];

export default function Step4PhysicalActivity({ data, onChange }: Props) {
  const d = data.physicalActivity;
  const activityTypes = d.activityTypes || [];

  const toggleActivity = (type: string) => {
    const updated = activityTypes.includes(type)
      ? activityTypes.filter((t) => t !== type)
      : [...activityTypes, type];
    onChange('physicalActivity', 'activityTypes', updated);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <label className="field-label">רמת פעילות גופנית כללית *</label>
        <div className="space-y-2.5">
          {ACTIVITY_LEVELS.map(({ value, label, desc }) => (
            <label key={value} className={`opt ${d.activityLevel === value ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="activityLevel"
                value={value}
                checked={d.activityLevel === value}
                onChange={(e) => onChange('physicalActivity', 'activityLevel', e.target.value)}
              />
              <div>
                <span>{label}</span>
                <span className="desc">{desc}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="field-label">סוגי פעילות גופנית שאתה/את עושה</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {ACTIVITY_TYPES.map((type) => (
            <label key={type} className={`opt ${activityTypes.includes(type) ? 'is-on' : ''}`}>
              <input
                type="checkbox"
                checked={activityTypes.includes(type)}
                onChange={() => toggleActivity(type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="field-label">כמה פעמים בשבוע?</label>
          <select
            value={d.weeklyFrequency || ''}
            onChange={(e) => onChange('physicalActivity', 'weeklyFrequency', e.target.value)}
            className="field-input"
          >
            <option value="">בחר...</option>
            {['0', '1', '2', '3', '4', '5', '6', '7+'].map((n) => (
              <option key={n} value={n}>{n} פעמים</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label">משך אימון ממוצע</label>
          <select
            value={d.sessionDuration || ''}
            onChange={(e) => onChange('physicalActivity', 'sessionDuration', e.target.value)}
            className="field-input"
          >
            <option value="">בחר...</option>
            <option value="פחות מ-30 דקות">פחות מ-30 דקות</option>
            <option value="30-45 דקות">30-45 דקות</option>
            <option value="45-60 דקות">45-60 דקות</option>
            <option value="60-90 דקות">60-90 דקות</option>
            <option value="יותר מ-90 דקות">יותר מ-90 דקות</option>
          </select>
        </div>
      </div>

      <div>
        <label className="field-label">האם יש מגבלות גופניות / פציעות?</label>
        <textarea
          value={d.activityLimitations || ''}
          onChange={(e) => onChange('physicalActivity', 'activityLimitations', e.target.value)}
          className="field-input"
          rows={2}
          placeholder="כאבי גב, פציעת ברך, אסתמה..."
        />
      </div>

      <div>
        <label className="field-label">איזה סוג פעילות תרצה לשלב בעתיד?</label>
        <textarea
          value={d.desiredActivity || ''}
          onChange={(e) => onChange('physicalActivity', 'desiredActivity', e.target.value)}
          className="field-input"
          rows={2}
          placeholder="ספר/י לנו..."
        />
      </div>
    </div>
  );
}
