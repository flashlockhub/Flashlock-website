import { sitePath } from "../../lib/site";
import { pageMetadata } from "../../lib/seo";
import Breadcrumbs from "../Breadcrumbs";

export const metadata = pageMetadata(
  "/terms/",
  "FlashLock Terms of Use",
  "Terms for using FlashLock, including Google Play subscriptions, free trials, accounts, study content and the FlashLock website."
);

export default function Terms() {
  return <main className="policyPage">
    <a className="brand" href={sitePath("/")}>FlashLock</a>
    <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms/" }]} />
    <h1>Terms of Use</h1>
    <p>Last updated 16 December 2026.</p>
    <p className="policyNote">These terms apply to the FlashLock Android app and the FlashLock website. Google Play’s terms and the details shown on its purchase screen also apply to purchases made through Google Play.</p>

    <h2>Who provides FlashLock</h2>
    <p>FlashLock is provided by <strong>Flash Lock PTY LTD</strong> (“FlashLock”, “we”, “us”). Contact us at <a href="mailto:hello@flashlock.app">hello@flashlock.app</a>.</p>

    <h2>Accepting these terms</h2>
    <p>By using FlashLock or buying a FlashLock subscription, you agree to these terms. The current beta is intended for adults aged 18 and over. Do not use the app or make a purchase if you cannot legally agree to these terms.</p>

    <h2>How access works</h2>
    <p>The current app lets a new user complete the introduction and a first learning break before showing its paywall. Continued app use then requires an active Premium subscription or another valid Premium entitlement, such as confirmed Founding Member access. Buying Premium does not require a FlashLock account.</p>
    <p>FlashLock is an Android beta. Features may be improved, replaced or removed as the app develops. We will not use this clause to take away rights that cannot lawfully be excluded or to misrepresent the service you purchased.</p>

    <h2>Subscriptions and the 7-day trial</h2>
    <p>FlashLock offers monthly and annual auto-renewing subscriptions through Google Play. The paywall and Google Play purchase screen show the current price, currency, billing period and offer available to you.</p>
    <ul>
      <li>Eligible customers may be offered a 7-day free trial. Google Play determines eligibility, so a trial may not be available if you previously subscribed or used an introductory offer.</li>
      <li>If you start a trial and do not cancel before it ends, Google Play will charge the price shown for your chosen plan.</li>
      <li>After that, a monthly plan renews each month and an annual plan renews each year until cancelled.</li>
      <li>Review the Google Play confirmation screen before purchasing; it shows the exact price, trial eligibility, renewal date and offer.</li>
    </ul>

    <h2>Managing, cancelling and restoring</h2>
    <p>You can manage or cancel through <a href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</a>. Uninstalling FlashLock, signing out or deleting a FlashLock account does not cancel a Google Play subscription. After cancellation, access normally continues until the end of the period already paid for, as shown by Google Play.</p>
    <p>Google Play processes payments and provides its purchase and refund channels. You can also contact us about a FlashLock service problem. This does not limit any refund, cancellation or other remedy available under applicable law. If Premium does not unlock, use <strong>Restore purchases</strong> with the Google Play account used to buy it, or contact us.</p>

    <h2>Accounts and entitlements</h2>
    <p>A Google or FlashLock sign-in may be used for community features or to confirm a separate Founding Member entitlement. It is not required for an ordinary Google Play purchase, and signing in is not a study-data backup service. Keep your sign-in details secure and do not give another person your verification codes.</p>

    <h2>Learning breaks and device permissions</h2>
    <p>FlashLock uses Android permissions such as Accessibility or Usage Access to provide learning breaks for apps and websites you choose. Android settings, device-manufacturer behaviour, battery controls, browser changes and other software can affect this feature. FlashLock does not promise that every app, website or method of access can always be interrupted or blocked.</p>

    <h2>Your cards and community content</h2>
    <p>You keep ownership of cards and other content you create. You are responsible for checking that your content is accurate, lawful and safe to use, and that you have permission to import, upload or share it.</p>
    <p>If you submit content to the public community catalogue, you give FlashLock a non-exclusive, worldwide, royalty-free licence to host, copy, scan, format, display and distribute that content through FlashLock for operating and improving the catalogue. You can withdraw a published submission using available controls or by contacting us, but withdrawal cannot recall copies that other people already downloaded or exported.</p>
    <p>Do not submit unlawful, harmful, deceptive or infringing content, malware, private information you lack permission to share, or content that interferes with FlashLock or another service. We may reject or remove content and restrict misuse where reasonably necessary to operate and protect the service.</p>

    <h2>Study information, not professional advice</h2>
    <p>FlashLock is a study tool. It does not promise academic results and does not provide medical, legal, financial or other professional advice. Check important information against suitable course materials or qualified professional sources.</p>

    <h2>Third-party services</h2>
    <p>Google Play processes purchases. RevenueCat helps present offers and verify Premium access. Firebase, AnkiDroid, speech providers and websites you choose to open may also have their own terms and privacy practices. FlashLock is not affiliated with Anki or AnkiDroid unless expressly stated.</p>

    <h2>Privacy</h2>
    <p>Read the <a href={sitePath("/privacy/")}>privacy overview</a> and the <a href="https://flashlockhub.github.io/flashlock-privacy/">full app privacy policy</a>. Deleting an account and cancelling a subscription are separate actions.</p>

    <h2>Australian consumer rights</h2>
    <p>Our services come with guarantees that cannot be excluded under the Australian Consumer Law. Nothing in these terms excludes, restricts or modifies a consumer guarantee, remedy or other right that cannot lawfully be excluded. Other mandatory consumer laws may also apply where you live.</p>

    <h2>Changes and contact</h2>
    <p>We may update these terms when FlashLock, its paid plans or applicable requirements change. The date above identifies the current version. Material changes will be communicated through the app, website or store where reasonably practicable.</p>
    <p>Questions, purchase problems or concerns: <a href="mailto:hello@flashlock.app">hello@flashlock.app</a>.</p>

    <footer>
      <a href={sitePath("/")}>FlashLock home</a>
      <a href={sitePath("/privacy/")}>Privacy</a>
      <a href={sitePath("/terms/")}>Terms</a>
      <a href={sitePath("/cookies/")}>Cookies</a>
    </footer>
  </main>;
}
