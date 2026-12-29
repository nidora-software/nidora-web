import React from 'react';
import LegalLayout from './LegalLayout';

const CONTACT = 'eren@nidora.dev';

/** Privacy policy for the War of Elements game. Update the effective date whenever the text changes. */
const PrivacyPage: React.FC = () => (
  <LegalLayout title="Privacy Policy" meta="War of Elements, by Nidora Software · Effective 29 December 2026">
    <p>
      This policy explains what information the War of Elements mobile game ("the game", "we") handles, and why.
      The short version: the game has no accounts, your progress stays on your device, and the only data that
      leaves your device is what the advertising and purchase services below need to work.
    </p>

    <h2>1. Information we do not collect</h2>
    <p>
      The game does not ask for your name, email address, phone number, contacts, photos, location or any account.
      Your game progress (units, gold, stage, settings) is stored only on your device. If you delete the game,
      that progress is gone; we keep no copy.
    </p>

    <h2>2. Services inside the game</h2>
    <p>The game uses three third-party services. Each receives only the data it needs and handles it under its own policy.</p>
    <ul>
      <li>
        <strong>Google AdMob (advertising).</strong> Shows the banner, between-round and optional rewarded ads. AdMob
        may receive your device's advertising identifier, IP address, device type and ad interaction data. Where the law requires it (for example in the EU and UK), a consent form is shown before any ad, and ads
        are personalised only if you agree; on iOS, the system also asks whether the app may track you, and
        declining keeps ads non-personalised. You can change your choice later from the game's menu under "Ad
        privacy options", and you can reset or limit the advertising identifier in your device settings. Ad
        content is capped at a parental-guidance rating. See <a href="https://policies.google.com/privacy">Google's privacy policy</a> and{' '}
        <a href="https://support.google.com/admob/answer/6128543">how Google uses data from AdMob apps</a>.
      </li>
      <li>
        <strong>RevenueCat (purchases).</strong> Processes in-app purchases made through the Apple App Store or
        Google Play and remembers which purchases belong to your device so they can be restored. RevenueCat receives
        purchase receipts from the store and an anonymous identifier it creates for your installation; it does not
        receive your name or payment details, which stay with Apple or Google. See{' '}
        <a href="https://www.revenuecat.com/privacy">RevenueCat's privacy policy</a>.
      </li>
      <li>
        <strong>Google Firebase (analytics and game settings).</strong> Firebase Analytics records how the game is
        played: battles started and finished, merges, purchases and ads viewed, with the stage they happened on,
        plus device type, app version, country and an app instance identifier Firebase creates for your
        installation. We use this to balance the game and see where players get stuck; it is not linked to you
        by name. Firebase Remote Config lets us adjust balance values and ad timing without an app update, using
        the same installation identifier. See{' '}
        <a href="https://firebase.google.com/support/privacy">Firebase's privacy information</a>. You can reset
        the identifier by reinstalling the game.
      </li>
    </ul>

    <h2>3. Purchases</h2>
    <p>
      Payments are handled entirely by the Apple App Store or Google Play. We never see your card or account
      details. Purchases of gold are consumed in the game; the "remove ads" purchase is tied to your store account
      and can be restored from the game's menu.
    </p>

    <h2>4. Children</h2>
    <p>
      The game is intended for players aged 13 and over and is not directed at children. We do not knowingly
      collect personal information from children under 13 (or the age that applies where you live). If you
      believe a child has used the game and that personal information was collected as a result, contact us
      and we will have it deleted.
    </p>

    <h2>5. Data sharing and selling</h2>
    <p>
      We do not sell personal information and we do not share it with anyone except the services named in section
      2, for the purposes described there. We do not use data brokers or analytics services beyond those listed.
    </p>

    <h2>6. Your rights</h2>
    <p>
      Depending on where you live (for example under the GDPR in the EU/UK or the CCPA in California), you may have
      the right to access, correct or delete personal information, to object to or restrict its processing, and to
      withdraw consent. Because the game holds no personal information itself, the practical steps are: change ad
      consent in the game's menu, reset your device's advertising identifier in its system settings, and contact us
      for anything else. We will answer within 30 days.
    </p>

    <h2>7. Security and retention</h2>
    <p>
      Data sent to the services above travels over encrypted connections. We retain nothing ourselves; each service
      keeps data for the period described in its own policy.
    </p>

    <h2>8. Changes</h2>
    <p>
      If this policy changes, the new version will be posted at this address with a new effective date. Material
      changes will also be noted in the game's store listing.
    </p>

    <h2>9. Contact</h2>
    <p>Nidora Software · <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
  </LegalLayout>
);

export default PrivacyPage;
