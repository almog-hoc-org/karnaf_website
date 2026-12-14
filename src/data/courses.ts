import { CHECKOUT_URL, COURSE_NAME, COURSE_PRICE } from "@/lib/constants";
import { TOTAL_CHAPTERS } from "@/data/courseStats";

/**
 * The digital courses, defined once. Names, prices, checkout links and
 * syllabus facts mirror the published courses on Schooler — change them
 * there first, then here. Both are fully self-serve: no personal support
 * is promised anywhere (1:1 accompaniment belongs to /premium).
 */
export interface CourseChapter {
  title: string;
  lessons: string[];
}

/** Access period on Schooler for both courses: 547 days. */
export const ACCESS_MONTHS = 18;

export const fullCourse = {
  slug: "course",
  path: "/course",
  name: COURSE_NAME,
  price: COURSE_PRICE,
  checkoutUrl: CHECKOUT_URL,
  chapters: TOTAL_CHAPTERS,
};

const pinuiChapters: CourseChapter[] = [
  {
    title: "מה זה התחדשות עירונית",
    lessons: [
      "מה זה התחדשות עירונית?",
      "הגדרות ומושגי חובה",
      "כמה זמן זה לוקח? ציר זמנים",
      "פוטנציאל הרווח בכל שלב",
      "מה חייבים לשאול בחיפוש",
      "איך מבררים פוטנציאל?",
      "ככה נמנעים מטעויות יקרות",
      "סיכום",
    ],
  },
  {
    title: "ככה מנתחים פינוי בינוי",
    lessons: [
      "החוזה: פתיחה",
      "החוזה: שכירות מהיזם",
      "החוזה: בחירת הדירות החדשות",
      "החוזה: החלק הכיף",
      "החוזה: האם מותר למכור לפני סיום הפרויקט?",
      "החוזה: הערת אזהרה ליזם",
      "החוזה: משך הפרויקט על פי היזם",
      "החוזה: מה היזם מתחייב לעשות ומי נושא בעלויות?",
      "החוזה: שדרוגים ושינויים בדירה החדשה",
      "טעויות יקרות: התנגדויות",
      "טעויות יקרות: הבדלים בתמורה",
      "טעויות יקרות: בניין מחוץ לתשריט",
      "החוזה: סיכום",
    ],
  },
  {
    title: "כלים לחיפוש וניתוח",
    lessons: [
      "אתר המידע התכנוני",
      "טבלת מתחמי התחדשות",
      "יד 2",
      "אתר העירייה",
      "מפת התחדשות עירונית",
    ],
  },
];

export const pinuiCourse = {
  slug: "pinui-binui",
  path: "/course/pinui-binui",
  name: "המדריך לעסקת פינוי בינוי",
  price: 390,
  checkoutUrl: "https://my.schooler.biz/s/119290/PinuiBinui",
  chapters: pinuiChapters,
  lessonCount: pinuiChapters.reduce((n, c) => n + c.lessons.length, 0),
  /** "מה תלמדו בקורס" — the course's own description on Schooler. */
  learn: [
    "מה זה התחדשות עירונית ופינוי בינוי, בשפה פשוטה ושלב אחר שלב",
    "מהם שלבי הפרויקט, ואיך יודעים כמה זמן הוא עומד לקחת",
    "איך להבין מהר אם הדירה והפרויקט שהציעו לכם טובים או לא",
    "האתרים המרכזיים למחקר, ואיך להשתמש בהם ביעילות",
    "הטעויות היקרות, ואיך להימנע מהן",
  ],
  audience: "מתאים לכל מי ששוקל לקנות דירה להשקעה במתחם פינוי בינוי.",
};
