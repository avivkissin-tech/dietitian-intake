import IntakeWizard from '../components/IntakeWizard';

export default function Home() {
  return (
    <main className="page" dir="rtl">
      <p className="brand">אביב קיסין, תזונאי קליני</p>
      <IntakeWizard />
      <p className="small mt-10">
        המידע נשמר בסודיות מלאה ומשמש לבניית תוכנית תזונה אישית. שיתוף ברשתות החברתיות נעשה רק באישור שלך
      </p>
    </main>
  );
}
