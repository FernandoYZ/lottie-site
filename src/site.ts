/** Site-wide facts in one place, so the pages, the policy and the structured data never disagree. */
export const site = {
  name: 'Lottie',
  tagline: 'Registro del ciclo menstrual privado: todo se queda en tu teléfono.',
  description:
    'App gratis de ciclo menstrual para Android: calendario menstrual, próxima menstruación, ovulación y días fértiles. Tus datos se quedan en tu teléfono, sin cuentas.',
  // TODO(owner): the support mailbox to publish.
  contactEmail: '',
  policyUpdated: '28 de diciembre de 2026',
  appVersion: '0.4.0',
  releaseDate: '2026-12-28',
  minAndroid: '8.0',
  author: 'Fernando Yovera',
  repo: 'https://github.com/FernandoYZ/lottie-app',
};

/** Direct link to the APK of `appVersion`; bump `appVersion` after each GitHub release. */
export const apkUrl = `${site.repo}/releases/download/v${site.appVersion}/lottie.apk`;
export const releaseUrl = `${site.repo}/releases/tag/v${site.appVersion}`;

/** Pages listed in the navigation and the sitemap. */
export const pages = [
  { href: '/', label: 'Inicio' },
  { href: '/privacidad/', label: 'Privacidad' },
  { href: '/soporte/', label: 'Soporte' },
];
