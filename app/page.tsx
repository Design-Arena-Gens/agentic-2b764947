import {
  DiscountCalculator,
  InterestBreakdownCalculator,
  SavingGoalCalculator,
  TipCalculator
} from "../components/Calculators";

const usageHighlights = [
  {
    title: "קניות והנחות",
    description: "מכירות סוף עונה, מבצעים בסופר ומועדוני לקוחות משתמשים באחוזים כדי לגרום לנו להרגיש שחסכנו."
  },
  {
    title: "משכנתא והלוואות",
    description: "בנקאים מדברים על ריבית שנתית, ריבית פריים וריבית אפקטיבית – כולם אחוזים שמתארים את מחיר הכסף."
  },
  {
    title: "שכר ותוספות",
    description: "הצעות עבודה כוללות תוספת אחוזים, בונוסים, העלאות יוקר מחיה והפרשות לפנסיה."
  },
  {
    title: "בריאות וכושר",
    description: "מדדי גוף, הרכב שומן והתקדמות בתוכנית אימונים נמדדים באמצעות אחוזים."
  }
];

const quickTips = [
  `10% = לזכור כמו מע"מ – הזיזו נקודה עשרונית אחת שמאלה.`,
  `15% = 10% + חצי מ-10% (הוסיף חצי מהתוצאה).`,
  `20% = כפול 2 ואז הזיזו נקודה (או 10% כפול 2).`,
  `25% = רבע – חלקו ב-4.`,
  `50% = חצי הסכום, תמיד הכי קל להתחיל ממנו.`
];

const vocabulary = [
  {
    term: "אחוז שנתי",
    explanation: "הכמות הנוספת על בסיס של שנה מלאה (לדוגמה ריבית או עליית מחירים)."
  },
  {
    term: "אחוז נקוב",
    explanation: "האחוז הכתוב בפרסום, שלא בהכרח משקף את התוצאה הסופית לאחר שילוב גורמים נוספים."
  },
  {
    term: "שיעור שינוי",
    explanation: "כמה משהו גדל או קטן ביחס לערך המקורי שלו."
  },
  {
    term: "הצמדה",
    explanation: "חישוב אחוזים שנתי לפי מדד (כמו מדד המחירים לצרכן)."
  }
];

export default function Page() {
  return (
    <main>
      <header>
        <h1>אחוזים בחיי היום יום</h1>
        <p>
          מדריך ידידותי שעוזר להבין איך אחוזים משפיעים על הארנק, על חסכונות ועל החלטות
          יומיומיות – עם כלי חישוב אינטראקטיביים ודוגמאות מהחיים האמיתיים.
        </p>
        <div className="badge-row" style={{ justifyContent: "center", marginTop: "24px" }}>
          <span className="badge">חיסכון חכם</span>
          <span className="badge">השוואת עלויות</span>
          <span className="badge">תכנון אישי</span>
        </div>
      </header>

      <section>
        <h2>למה אחוזים כל כך חשובים?</h2>
        <p>
          אחוזים מאפשרים לנו להשוות ערכים בקלות, להבין את גודל ההשפעה של כל שינוי ולגלות במהירות אם
          עסקה מסוימת משתלמת. ברגע שהופכים את החשבון לאינטואיטיבי, קל יותר לראות את התמונה המלאה –
          כמה נחסוך, כמה נשלם, ומה בעצם המשמעות של ספרות קטנות בחוזה או במודעת מבצע.
        </p>
      </section>

      <section>
        <h2>איפה פוגשים אחוזים ביום־יום</h2>
        <div className="grid grid-2">
          {usageHighlights.map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>כלי החישוב שלנו</h2>
        <p>
          היעזרו במחשבים הקטנים כדי לחשב הכל בלחיצת כפתור – הנחות, טיפים, חסכונות וריבית. הזינו מספרים
          משלכם וראו איך האחוזים מתרגמים מידית לתוצאה שקל להבין.
        </p>
        <div className="grid grid-2" style={{ marginTop: "32px" }}>
          <DiscountCalculator />
          <TipCalculator />
          <SavingGoalCalculator />
          <InterestBreakdownCalculator />
        </div>
      </section>

      <section>
        <h2>טיפים לזכירת אחוזים בלי מחשבון</h2>
        <div className="grid grid-2">
          <div className="card">
            <h3>שיטות מהירות בראש</h3>
            <ul>
              {quickTips.map((tip) => (
                <li key={tip} style={{ marginBottom: "12px", lineHeight: 1.6 }}>
                  <span className="highlight">{tip.split(" = ")[0]}</span>
                  {` = ${tip.split(" = ")[1]}`}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>צעדים לחישוב מהיר</h3>
            <ol style={{ lineHeight: 1.7 }}>
              <li>התחילו ב-10% – ברוב המקרים זו נקודת ייחוס מצוינת.</li>
              <li>שחקו עם כפל או חילוק: חצי עבור 5%, כפול 2 עבור 20%.</li>
              <li>פרקו מספרים מורכבים לחלקים קטנים שנוח לחשב בראש.</li>
              <li>בדקו את עצמכם: האם התוצאה הגיונית ביחס לערך המקורי?</li>
            </ol>
          </div>
        </div>
      </section>

      <section>
        <h2>אוצר מילים מרכזי</h2>
        <table className="table">
          <thead>
            <tr>
              <th>מונח</th>
              <th>מה זה אומר?</th>
            </tr>
          </thead>
          <tbody>
            {vocabulary.map((item) => (
              <tr key={item.term}>
                <td>{item.term}</td>
                <td>{item.explanation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>שילוב אחוזים בתכנון פיננסי</h2>
        <p>
          כדי לשלוט טוב יותר בכסף, מומלץ לעקוב אחרי אחוזי הוצאה מהמשכורת, אחוז החיסכון מההכנסה ואחוז
          הריבית שתשלמו על אשראי. אפשר להוסיף לוח בקרה אישי – טבלה או גיליון – שבו מסמנים כל חודש את
          הנתונים ומוודאים שהם נשארים בתחום שנוח לכם.
        </p>
        <p>
          לדוגמה, קבעו יעד שחיסכון חודשי יהיה לפחות <span className="highlight">15%</span> מההכנסה נטו, או
          שסה״כ ההוצאות הקבועות לא יעלו על <span className="highlight">45%</span>. ברגע שהיעדים מוגדרים
          באחוזים קל להשוות בין חודשים ולזהות שינויים.
        </p>
      </section>

      <footer>
        נבנה באהבה כדי לעזור לכולנו לקבל החלטות מושכלות יותר עם מספרים קטנים שמספרים סיפורים גדולים.
      </footer>
    </main>
  );
}
