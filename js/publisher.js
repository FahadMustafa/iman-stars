// Shared with the offline review tools. Ignore family difficulty overrides and file metadata.
function reviewContent(q) {
  return JSON.stringify([q.id, q.baseLevel ?? q.level, q.type, q.cat, q.q, q.clues, q.items,
    q.options, q.answer, q.explain, q.source]);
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
if (typeof module !== 'undefined') module.exports = { reviewContent };
