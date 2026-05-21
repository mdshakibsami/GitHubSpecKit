const subscriptions = [];

function list() {
  return subscriptions;
}

function create(url) {
  const id = Date.now().toString();
  const addedAt = new Date().toISOString();
  const sub = { id, url, addedAt };
  subscriptions.push(sub);
  return sub;
}

module.exports = { list, create };
