/**
 * About Aziel for the AZConsent Worker page.
 * Published work only. Identity on this page is Aziel Eliab only.
 * No legal name, no home, no location, no visible 15:20 chrome.
 * GodLock is a product name.
 */

export const PERSON_ID = "https://www.azieleliab.com/#aziel";
export const AUTHOR = "Aziel Eliab";

export const ABOUT_AZIEL = Object.freeze({
  identity: AUTHOR,
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
});

export const ABOUT_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
]);

const LIBRARY_ORIGIN = "https://www.azielcorpuslibrary.net";
const LIBRARY_INDEX = `${LIBRARY_ORIGIN}/v1/library-index`;

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function listHtml(items) {
  return items.map((line) => `    <li>${escapeHtml(line)}</li>`).join("\n");
}

export function aboutAzielSectionHtml() {
  return `<section class="section cite" id="about-aziel">
  <h2 id="about-aziel-heading">About Aziel <span class="hashtag">#about-aziel</span></h2>
  <p class="lede">${escapeHtml(ABOUT_AZIEL.mission[0])} The public identity is the published work.</p>
  <p>Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>. Identity <strong>${escapeHtml(ABOUT_AZIEL.identity)}</strong> only. GodLock is a product name.</p>
  <h3>Goals</h3>
  <ul>
${listHtml(ABOUT_AZIEL.goals)}
  </ul>
  <h3>Philosophy</h3>
  <ul>
${listHtml(ABOUT_AZIEL.philosophy)}
  </ul>
  <h3>Mission</h3>
  <ul>
${listHtml(ABOUT_AZIEL.mission)}
  </ul>
  <h3>Status</h3>
  <ul>
${listHtml(ABOUT_AZIEL.status)}
  </ul>
  <p class="quiet">Published work surfaces only. Not a biography. ${ABOUT_SOURCES.map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u)}</a>`).join(" · ")}.</p>
</section>`;
}

/**
 * Static library-tip note. The library host keeps its own label.
 * This tracker does not use that label for itself.
 */
export function corpusTipSectionHtml() {
  return `<section class="section cite" id="foldlock-corpus-tip">
  <h2>FoldLock corpus tip <span class="hashtag">#foldlock-corpus-tip</span></h2>
  <p><strong>AZCL-FOLD-TIP-1.0</strong> is a hash-verified tip on Aziel Runtime (label REAL). The full Aziel Digital Library stays on <a href="${LIBRARY_ORIGIN}/">${LIBRARY_ORIGIN}/</a> (that library host's published label is LIVE). In-process D1 is SLOT unless <code>CORPUS_D1</code> is bound. This AZConsent Worker does not contain that library. The library label is not a label for this download tracker.</p>
  <p class="quiet">Index cite: <a href="${LIBRARY_INDEX}">${LIBRARY_INDEX}</a>. Open and verify through FragGate on aziel-runtime. This page does not run pack-verify.</p>
</section>`;
}
