'use client';
import { IntakeFormData, MARKETING_CONSENT_OPTIONS } from '@/app/types/form';

interface Props {
  data: IntakeFormData;
  onChange: (section: keyof IntakeFormData, field: string, value: string | boolean) => void;
}

function SummarySection({ title, items }: { title: string; items: [string, string][] }) {
  const validItems = items.filter(([, v]) => v && v !== '' && v !== '[]');
  if (validItems.length === 0) return null;
  return (
    <div>
      <h3 className="sum-title">{title}</h3>
      <div className="card space-y-1.5">
        {validItems.map(([label, value]) => (
          <div key={label} className="flex gap-2 text-[1.0625rem]">
            <span className="text-[color:var(--muted)] shrink-0">{label}:</span>
            <span className="min-w-0 break-words">{Array.isArray(value) ? (value as string[]).join(', ') : value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Step8Summary({ data, onChange }: Props) {
  const p = data.personalDetails;
  const g = data.goals;
  const m = data.medicalBackground;
  const pa = data.physicalActivity;
  const fp = data.foodPreferences;
  const co = data.cookingOrganization;
  const hs = data.homeSupport;

  const calcBMI = () => {
    const w = parseFloat(g.currentWeight || '');
    const h = parseFloat(g.height || '') / 100;
    if (w && h) return (w / (h * h)).toFixed(1);
    return null;
  };
  const bmi = calcBMI();

  return (
    <div className="space-y-6" dir="rtl">
      {bmi && (
        <p className="text-[color:var(--text-2)]">BMI מחושב: <strong>{bmi}</strong></p>
      )}

      <SummarySection title="פרטים אישיים" items={[
        ['שם', `${p.firstName || ''} ${p.lastName || ''}`.trim()],
        ['טלפון', p.phone || ''],
        ['אימייל', p.email || ''],
        ['עיר', p.city || ''],
        ['הגיע דרך', p.referralSource || ''],
      ]} />

      <SummarySection title="מטרות" items={[
        ['מטרות עיקריות', (g.primaryGoals || []).join(', ')],
        ['משקל נוכחי', g.currentWeight ? `${g.currentWeight} ק"ג` : ''],
        ['משקל יעד', g.targetWeight ? `${g.targetWeight} ק"ג` : ''],
        ['גובה', g.height ? `${g.height} ס"מ` : ''],
      ]} />

      <SummarySection title="רקע רפואי" items={[
        ['מצבים רפואיים', (m.conditions || []).join(', ')],
        ['תרופות', m.medications || ''],
        ['אלרגיות', m.allergies || ''],
        ['אי-סבילות', m.foodIntolerances || ''],
        ['הנחיות מהרופא', m.doctorGuidelines || ''],
      ]} />

      <SummarySection title="פעילות גופנית" items={[
        ['רמת פעילות', pa.activityLevel || ''],
        ['סוגי פעילות', (pa.activityTypes || []).join(', ')],
        ['תדירות', pa.weeklyFrequency ? `${pa.weeklyFrequency} פעמים/שבוע` : ''],
      ]} />

      <SummarySection title="אוכל והעדפות" items={[
        ['סגנון תזונה', ((fp as unknown as { dietaryStyles?: string[] }).dietaryStyles || []).join(', ')],
        ['ארוחות ביום', fp.mealsPerDay || ''],
        ['שתיית מים', fp.waterIntake || ''],
        ['אלכוהול', fp.alcoholConsumption || ''],
      ]} />

      <SummarySection title="בישול והתארגנות" items={[
        ['תדירות בישול', co.cookingFrequency || ''],
        ['מיומנות בישול', co.cookingSkill || ''],
        ['זמן להכנה', co.mealPrepTime || ''],
        ['אכילה בחוץ', co.eatingOut || ''],
      ]} />

      <SummarySection title="תמיכה ביתית" items={[
        ['הרכב משפחה', hs.householdMembers || ''],
        ['תמיכה משפחתית', hs.familySupport || ''],
      ]} />

      {data.uploadedFiles.length > 0 && (
        <div>
          <h3 className="sum-title">קבצים מצורפים ({data.uploadedFiles.length})</h3>
          <div className="card space-y-1.5">
            {data.uploadedFiles.map((f, i) => (
              <div key={i} className="truncate text-[1.0625rem]" dir="auto">{f.name}</div>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="field-label">הערות נוספות</label>
        <textarea
          value={data.additionalNotes}
          onChange={(e) => onChange('additionalNotes' as keyof IntakeFormData, '', e.target.value)}
          className="field-input"
          rows={3}
          placeholder="כל דבר נוסף שחשוב לך לשתף..."
        />
      </div>

      <fieldset>
        <legend className="sub-title mb-2">שיתוף ברשתות החברתיות</legend>
        <p className="text-[color:var(--text-2)] mb-4">
          האם אפשר לשתף ברשתות החברתיות שלי הודעות ששלחת לי ותוצאות מהליווי שלך?
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {MARKETING_CONSENT_OPTIONS.map((option) => (
            <label key={option} className={`opt ${data.marketingConsent === option ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="marketingConsent"
                value={option}
                checked={data.marketingConsent === option}
                onChange={() => onChange('marketingConsent', '', option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <p className="small mt-3">
          התשובה שלך לא תשפיע על הליווי. אפשר לשנות את התשובה בכל עת.
        </p>
      </fieldset>

      <div>
        <label className="check">
          <input
            type="checkbox"
            checked={data.consentGiven}
            onChange={(e) => onChange('consentGiven' as keyof IntakeFormData, '', e.target.checked as unknown as string)}
          />
          <span>
            אני מאשר/ת שהמידע שמסרתי נכון ומלא. אני מסכים/ה לשימוש בפרטים אלו לצורך קביעת תוכנית תזונה אישית. המידע יישמר בסודיות מלאה ולא יועבר לגורמים שלישיים.
          </span>
        </label>
      </div>
    </div>
  );
}
