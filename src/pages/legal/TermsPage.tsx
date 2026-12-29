import React from 'react';
import LegalLayout from './LegalLayout';

const CONTACT = 'eren@nidora.dev';
const GOVERNING_LAW = 'the Republic of Türkiye';

/** Terms of use for the War of Elements game. Update the effective date whenever the text changes. */
const TermsPage: React.FC = () => (
  <LegalLayout title="Terms of Use" meta="War of Elements, by Nidora Software · Effective 28 December 2026">
    <p>
      By installing or playing War of Elements ("the game") you agree to these terms. If you do not agree, do not use
      the game. If you are under the age of majority where you live, a parent or guardian must agree on your behalf.
    </p>

    <h2>1. Licence</h2>
    <p>
      We grant you a personal, non-exclusive, non-transferable licence to install and play the game on devices you
      own or control, for your own entertainment. The game, its characters, art, sounds, code and name belong to
      Nidora Software or its licensors. You may not copy, modify, sell, rent, reverse-engineer or distribute the
      game or any part of it, except where the law allows it regardless of this clause.
    </p>

    <h2>2. Virtual items</h2>
    <p>
      Gold, units and other in-game items are features of the game with no real-world value. They cannot be
      exchanged for money or anything of value outside the game, and you do not own them: you receive a limited
      right to use them within the game. We may change, rebalance, add or remove virtual items and game rules at
      any time to keep the game fair and working.
    </p>

    <h2>3. Purchases</h2>
    <p>
      Purchases are made through the Apple App Store or Google Play under their terms, and they handle payment,
      taxes and refunds. Prices are shown in the store before you buy. Gold purchases are delivered to the device
      that made them. The "remove ads" purchase is linked to your store account and can be restored from the game's
      menu on any of your devices signed into that account. Refund requests go to Apple or Google under their
      policies; a refunded purchase may be removed from the game.
    </p>

    <h2>4. Advertising</h2>
    <p>
      The free version of the game shows advertisements, including optional rewarded ads you can choose to watch
      for an in-game bonus. Ads are provided by third parties and we are not responsible for their content. The
      "remove ads" purchase removes banner and between-round ads; rewarded ads remain available because they are
      optional and you choose when to watch them.
    </p>

    <h2>5. Fair play</h2>
    <p>
      Do not cheat, tamper with the game's data or code, use automation, exploit bugs for advantage, or interfere
      with the game's services. We may reset progress or stop serving a device that does so.
    </p>

    <h2>6. Availability and changes</h2>
    <p>
      We may update, change or discontinue the game or any feature at any time, with or without notice. Updates may
      be required to keep playing. The game works offline, but ads, purchases and remote settings need a connection.
    </p>

    <h2>7. No warranty</h2>
    <p>
      The game is provided "as is" and "as available". To the fullest extent the law allows, we make no warranties
      about it, including that it will be uninterrupted, error-free or suitable for a particular purpose. Nothing in
      these terms limits rights that consumer law gives you and that cannot be waived.
    </p>

    <h2>8. Liability</h2>
    <p>
      To the fullest extent the law allows, Nidora Software is not liable for any indirect, incidental or
      consequential loss arising from the game, and our total liability for any claim is limited to the amount you
      paid us for the game in the 12 months before the claim. This does not exclude liability that cannot be
      excluded by law.
    </p>

    <h2>9. Termination</h2>
    <p>
      You can stop using the game at any time by deleting it. We may end your licence if you breach these terms.
      Sections 2, 7, 8 and 10 survive termination.
    </p>

    <h2>10. Governing law</h2>
    <p>
      These terms are governed by the laws of {GOVERNING_LAW}, without affecting any mandatory consumer protection
      you have where you live. Disputes go to the courts of {GOVERNING_LAW} unless the law where you live requires
      otherwise.
    </p>

    <h2>11. Changes to these terms</h2>
    <p>
      We may update these terms. The current version is always at this address with its effective date; continuing
      to play after a change means you accept it.
    </p>

    <h2>12. Contact</h2>
    <p>Nidora Software · <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
  </LegalLayout>
);

export default TermsPage;
