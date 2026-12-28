'use client';
import { IntakeFormData } from '@/app/types/form';

interface Props {
  data: IntakeFormData;
  onChange: (section: keyof IntakeFormData, field: string, value: string) => void;
}

export default function Step7HomeSupport({ data, onChange }: Props) {
  const d = data.homeSupport;

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <label className="field-label">מי גר איתך בבית?</label>
        <select
          value={d.householdMembers || ''}
          onChange={(e) => onChange('homeSupport', 'householdMembers', e.target.value)}
          className="field-input"
        >
          <option value="">בחר...</option>
          <option value="גר לבד">גר לבד</option>
          <option value="עם בן/בת זוג">עם בן/בת זוג</option>
          <option value="עם ילדים">עם ילדים</option>
          <option value="עם בן/בת זוג וילדים">עם בן/בת זוג וילדים</option>
          <option value="עם הורים">עם הורים</option>
          <option value="שותפים">שותפים</option>
          <option value="אחר">אחר</option>
        </select>
      </div>

      <div>
        <label className="field-label">האם בני הבית תומכים בתהליך שלך?</label>
        <div className="space-y-2.5">
          {[
            { value: 'תמיכה מלאה', desc: 'כולם מעודדים ותומכים' },
            { value: 'תמיכה חלקית', desc: 'חלקם תומכים' },
            { value: 'אדישות', desc: 'לא מתנגדים אבל לא מסייעים' },
            { value: 'קושי', desc: 'יש קצת התנגדות / אי הבנה' },
          ].map(({ value, desc }) => (
            <label key={value} className={`opt ${d.familySupport === value ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="familySupport"
                value={value}
                checked={d.familySupport === value}
                onChange={(e) => onChange('homeSupport', 'familySupport', e.target.value)}
              />
              <div>
                <span>{value}</span>
                <span className="desc">{desc}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="field-label">האם אתה/את מבשל/ת גם לבני הבית?</label>
        <div className="flex flex-wrap gap-3">
          {['כן, תמיד', 'לרוב', 'לפעמים', 'לא'].map((opt) => (
            <label key={opt} className={`opt ${d.cookingForFamily === opt ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="cookingForFamily"
                value={opt}
                checked={d.cookingForFamily === opt}
                onChange={(e) => onChange('homeSupport', 'cookingForFamily', e.target.value)}
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="field-label">האם לבני הבית יש צרכים תזונתיים מיוחדים?</label>
        <textarea
          value={d.familyDietaryNeeds || ''}
          onChange={(e) => onChange('homeSupport', 'familyDietaryNeeds', e.target.value)}
          className="field-input"
          rows={2}
          placeholder="ילד עם אלרגיה, בן זוג שמעדיף בשר..."
        />
      </div>

      <div>
        <label className="field-label">מה האתגרים העיקריים שלך בבית?</label>
        <textarea
          value={d.challengesAtHome || ''}
          onChange={(e) => onChange('homeSupport', 'challengesAtHome', e.target.value)}
          className="field-input"
          rows={3}
          placeholder="חטיפים בבית, ילדים שרוצים אוכל לא בריא, לחץ ממשפחה..."
        />
      </div>

      <div>
        <label className="field-label">במה תרצה שנעזור לך יותר?</label>
        <textarea
          value={d.supportNeeded || ''}
          onChange={(e) => onChange('homeSupport', 'supportNeeded', e.target.value)}
          className="field-input"
          rows={3}
          placeholder="תמיכה רגשית, מתכונים משפחתיים, הדרכה לבני הבית..."
        />
      </div>
    </div>
  );
}
