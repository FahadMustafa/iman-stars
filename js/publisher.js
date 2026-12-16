// Shared with the offline review tools. Ignore family difficulty overrides and file metadata.
function reviewContent(q) {
  return JSON.stringify([q.id, q.baseLevel ?? q.level, q.type, q.cat, q.q, q.clues, q.items,
    q.options, q.answer, q.explain, q.source]);
}

// Short content hash: changes whenever a question is edited (reports, flags and learning history use it).
function revisionOf(q) {
  let hash = 0;
  const content = reviewContent(q);
  for (let i = 0; i < content.length; i++) hash = (Math.imul(31, hash) + content.charCodeAt(i)) | 0;
  return hash.toString(36);
}

const publisherIds = new Set();
async function checkPublisherBank() {
  publisherIds.clear();
  const entries = Object.entries(PUBLISHER.approved);
  await Promise.all(entries.map(async ([id, hash]) => {
    if (!Object.hasOwn(byId, id)) return;
    const bytes = new TextEncoder().encode(reviewContent(byId[id]));
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const actual = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
    if (actual === hash) publisherIds.add(id);
  }));
}
if (typeof module !== 'undefined') module.exports = { reviewContent, revisionOf };
