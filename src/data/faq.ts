// Single source for the visible FAQ and its FAQPage JSON-LD (answers may contain simple HTML).
import { SITE } from "./site";

export interface Faq { q: string; a: string; }

export const faqs: Faq[] = [
  { q: "Is Shuuchuu free?", a: "Yes. The core app is free to download and use." },
  { q: "Do I need an account?", a: "No. You can use everything without one. An account is only needed for the optional sync and for Grove, the friends corner." },
  { q: "Where is my data stored?", a: "On your own PC, in a local database. Nothing leaves your computer unless you turn on optional sync, and even then your diary is only ever sent encrypted with a passphrase that only you know." },
  { q: "Does it work offline?", a: "Yes. Shuuchuu is offline-first, so everything works without an internet connection." },
  { q: "Windows says \"Windows protected your PC\". Is that safe?", a: "Shuuchuu is new and the installer is not code-signed yet, so Windows SmartScreen shows a warning for apps it has not seen before. Click <strong>More info</strong>, then <strong>Run anyway</strong>." },
  { q: "What about Mac, Linux, iPhone or Android?", a: `The desktop app is for Windows 10 and 11 (64-bit). On any other device, open the <a href="${SITE.webUrl}" target="_blank" rel="noopener">web app at ${SITE.webHost}</a>: it works in a modern browser and has a layout made for phones. A native Android app is planned, with no date promised yet.` },
  { q: "Is the web app different from the Windows app?", a: "It has the same sections: Today, Tasks, Goals, Habits, Focus Time, Calendar, Notes, Diary, Wellness and Momentum with the Shuuchuu Garden and Shuuchuu Corners games. Three desktop-only extras are missing, because a browser cannot do them: the floating always-on-top mini timer, the global quick-capture hotkey, and launching at login. The web app keeps your data in your browser, so back it up to a file or sign in to the free optional account if you want a safe copy." },
  { q: "It says beta. What does that mean?", a: `This is version ${SITE.version}. It is an early release, so you may meet rough edges and things will keep changing. Your feedback shapes what comes next: email <a href="mailto:${SITE.email}">${SITE.email}</a> with bugs or ideas.` },
  { q: "How do I back up or uninstall?", a: "Use the backup option in the app to save your data to a file whenever you like. Uninstalling removes your local data too, so make a backup first if you want to keep it." },
];

export const stripHtml = (h: string) => h.replace(/<[^>]+>/g, "");
