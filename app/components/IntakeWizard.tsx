'use client';
import { useEffect, useRef, useState } from 'react';
import { IntakeFormData } from '@/app/types/form';
import ProgressBar from './ProgressBar';
import Step1PersonalDetails from './steps/Step1PersonalDetails';
import Step2Goals from './steps/Step2Goals';
import Step3MedicalBackground from './steps/Step3MedicalBackground';
import Step4PhysicalActivity from './steps/Step4PhysicalActivity';
import Step5FoodPreferences from './steps/Step5FoodPreferences';
import Step6CookingOrganization from './steps/Step6CookingOrganization';
import Step7HomeSupport from './steps/Step7HomeSupport';
import Step8Summary from './steps/Step8Summary';
import FileUpload from './FileUpload';
import { UploadedFile } from '@/app/types/form';

const STEPS = [
  { title: 'פרטים אישיים' },
  { title: 'מטרות' },
  { title: 'רקע רפואי' },
  { title: 'פעילות גופנית' },
  { title: 'אוכל והעדפות' },
  { title: 'בישול' },
  { title: 'תמיכה ביתית' },
  { title: 'סיכום' },
];

const INITIAL_DATA: IntakeFormData = {
  personalDetails: {},
  goals: {},
  medicalBackground: {},
  physicalActivity: {},
  foodPreferences: {},
  cookingOrganization: {},
  homeSupport: {},
  uploadedFiles: [],
  additionalNotes: '',
  consentGiven: false,
  marketingConsent: '',
};

export default function IntakeWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<IntakeFormData>(INITIAL_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // מעבר שלב: חוזרים לראש הדף והפוקוס עובר לכותרת, כמו בשאלון שבאתר
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, submitted]);

  const handleChange = (section: keyof IntakeFormData, field: string, value: string | string[] | boolean) => {
    if (section === 'additionalNotes') {
      setData((prev) => ({ ...prev, additionalNotes: value as string }));
    } else if (section === 'consentGiven') {
      setData((prev) => ({ ...prev, consentGiven: value as boolean }));
    } else if (section === 'marketingConsent') {
      setData((prev) => ({ ...prev, marketingConsent: value as string }));
    } else {
      setData((prev) => ({
        ...prev,
        [section]: { ...(prev[section] as object), [field]: value },
      }));
    }
  };

  const handleFilesChange = (files: UploadedFile[]) => {
    setData((prev) => ({ ...prev, uploadedFiles: files }));
  };

  const handleSubmit = async () => {
    if (!data.consentGiven) {
      alert('יש לאשר את תנאי השימוש לפני שליחה');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setSubmitted(true);
      } else {
        setSubmitError('שגיאה בשליחה. אנא נסה שנית.');
      }
    } catch {
      setSubmitError('שגיאה בחיבור לשרת. אנא נסה שנית.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-4" dir="rtl">
        <h1 ref={headingRef} tabIndex={-1} className="title">השאלון נשלח בהצלחה</h1>
        <p className="lead">
          {data.personalDetails.firstName ? `תודה, ${data.personalDetails.firstName}.` : 'תודה.'}{' '}
          אביב יחזור אליך בקרוב.
        </p>

        <div className="card">
          <h2 className="sub-title mb-3">סרטון פתיחה</h2>
          <p className="text-[color:var(--text-2)]">
            לפני שמתחילים, מצלמים סרטון קצר בטלפון. זו ההתחייבות האישית שלך כלפי עצמך וכלפי העולם. הסרטון נשמר אצלך ואפשר לחזור אליו בכל עת.
          </p>
          <p className="font-bold mt-6 mb-2">על מה לספר:</p>
          <ol className="list-decimal pr-6 space-y-2 text-[color:var(--text-2)] marker:text-[color:var(--wood)] marker:font-bold">
            <li>מה המצב הנוכחי שלי</li>
            <li>למה אני מתחיל/ה בליווי</li>
            <li>מה הציפיות שלי מעצמי ומהתהליך</li>
            <li>לאיזו תוצאה אני רוצה להגיע</li>
            <li>בסוף, שולחים את הסרטון גם אליי (רשות), כדי שגם אני אהיה שותף להתחייבות שלך מול עצמך</li>
          </ol>
        </div>
      </div>
    );
  }

  const isLastStep = step === STEPS.length - 1;

  return (
    <div dir="rtl">
      {step === 0 && (
        <header>
          <h1 className="title">שאלון קליטה</h1>
          <p className="lead">אנא מלא/י את הפרטים הבאים לפני הפגישה הראשונה</p>
        </header>
      )}

      <ProgressBar currentStep={step} totalSteps={STEPS.length} />

      <h2 ref={headingRef} tabIndex={-1} className="step-title">{STEPS[step].title}</h2>

      {step === 0 && <Step1PersonalDetails data={data} onChange={handleChange} />}
      {step === 1 && <Step2Goals data={data} onChange={handleChange} />}
      {step === 2 && <Step3MedicalBackground data={data} onChange={handleChange} />}
      {step === 3 && <Step4PhysicalActivity data={data} onChange={handleChange} />}
      {step === 4 && <Step5FoodPreferences data={data} onChange={handleChange} />}
      {step === 5 && <Step6CookingOrganization data={data} onChange={handleChange} />}
      {step === 6 && (
        <div className="space-y-10">
          <Step7HomeSupport data={data} onChange={handleChange} />
          <div>
            <h3 className="sub-title">העלאת מסמכים</h3>
            <p className="small mb-4">(בדיקות דם, מסמכים רפואיים)</p>
            <FileUpload files={data.uploadedFiles} onFilesChange={handleFilesChange} />
          </div>
        </div>
      )}
      {step === 7 && <Step8Summary data={data} onChange={handleChange} />}

      {submitError && <p role="alert" className="err mt-6">{submitError}</p>}

      <div className="flex gap-3 mt-8">
        {step > 0 && (
          <button type="button" onClick={() => setStep((s) => s - 1)} disabled={submitting} className="btn-ghost">
            הקודם
          </button>
        )}
        {isLastStep ? (
          <button type="button" onClick={handleSubmit} disabled={submitting || !data.consentGiven} className="btn-primary">
            {submitting ? 'שולח...' : 'שליחה'}
          </button>
        ) : (
          <button type="button" onClick={() => setStep((s) => s + 1)} className="btn-primary">
            המשך
          </button>
        )}
      </div>
    </div>
  );
}
