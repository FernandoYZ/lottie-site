/** Site-wide facts in one place, so the policy and the support page never disagree. */
export const site = {
  name: 'Lottie',
  tagline: 'Un registro personal de tu ciclo menstrual.',
  // TODO(owner): the support mailbox to publish; Google Play requires a contact email.
  contactEmail: '',
  policyUpdated: '1 de diciembre de 2026',
  appVersion: '0.1.1',
  repo: 'https://github.com/FernandoYZ/lottie-app',
};

/** Direct link to the APK of `appVersion`; bump `appVersion` after each GitHub release. */
export const apkUrl = `${site.repo}/releases/download/v${site.appVersion}/lottie.apk`;
export const releaseUrl = `${site.repo}/releases/tag/v${site.appVersion}`;
