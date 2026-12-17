/**
 * AZConsent launch parts (AZRT-WORKER-LAUNCH-1.0).
 * Hashtags are slug-prefixed and specific to this starter.
 * Do not paste another product's part copy.
 * Author: Aziel Eliab only.
 */

export const LAUNCH_PARTS = Object.freeze([
  {
    tag: "#azconsent",
    title: "AZConsent",
    body: "Evaluate an exact-purpose time-bounded grant against local revocation status. A positive result is advisory only.",
  },
  {
    tag: "#azconsent-exact-purpose",
    title: "Exact purpose",
    body: "The preview matches purpose to requestedPurpose and subject to requestedSubject. A mismatch returns scope_mismatch. That match is not a grant.",
  },
  {
    tag: "#azconsent-time-bounded",
    title: "Time bounded",
    body: "expiresAt and now are fixture-supplied Unix seconds. They are not a trusted clock and they are not a receipt time.",
  },
  {
    tag: "#azconsent-local-revocation",
    title: "Local revocation",
    body: "A revoked flag on the local record returns revoked. This preview does not recall copies that already left the machine.",
  },
  {
    tag: "#azconsent-advisory-preview",
    title: "Advisory preview",
    body: "A passing check returns local_match_not_authority in preview mode. It does not authorize an action, mint a Runtime receipt, or prove identity.",
  },
  {
    tag: "#azconsent-check-purpose",
    title: "check-purpose",
    body: "The local command is npm run preview -- fixtures/example.json. This Worker does not run check-purpose. DecisionGATE remains the action gate. AZOS remains the registered-command surface.",
  },
  {
    tag: "#azconsent-not-registered",
    title: "Not registered",
    body: "Catalog status on the starter candidate is not_registered. Suggested bucket plain is a draft label, not a Softwares card on this page.",
  },
]);

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function launchHashtagPartsHtml() {
  const items = LAUNCH_PARTS.map(
    (part) => `  <article class="launch-part" id="${escapeHtml(part.tag.slice(1))}">
    <h3><span class="hashtag">${escapeHtml(part.tag)}</span> ${escapeHtml(part.title)}</h3>
    <p>${escapeHtml(part.body)}</p>
  </article>`,
  ).join("\n");
  return `<section class="section launch-parts" id="launch-parts" data-slug="azconsent">
  <h2 id="parts-heading">Parts</h2>
  <p>Product-specific <code>#hashtag</code> parts for <strong>AZConsent</strong> (<code>azconsent</code>). These tags are not copied from another product.</p>
${items}
</section>`;
}
