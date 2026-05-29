export const normalizeQuery = (query) => query.trim().toLowerCase();

export const matchesSearch = (query, ...values) => {
  const q = normalizeQuery(query);
  if (!q) return true;
  const haystack = values
    .flat()
    .filter(Boolean)
    .map((v) => String(v).toLowerCase())
    .join(' ');
  return haystack.includes(q);
};

const pushStrings = (target, value) => {
  if (!value) return;
  if (Array.isArray(value)) value.forEach((v) => pushStrings(target, v));
  else target.push(String(value));
};

export const getItemSearchText = (item) => {
  const parts = [];
  pushStrings(parts, item.name);
  pushStrings(parts, item.fileType);
  pushStrings(parts, item.date);
  pushStrings(parts, item.preview?.title);
  pushStrings(parts, item.preview?.intro);
  pushStrings(parts, item.preview?.hint);

  const d = item.data;
  if (!d) return parts;

  pushStrings(parts, d.title);
  pushStrings(parts, d.org);
  pushStrings(parts, d.location);
  pushStrings(parts, d.tag);
  pushStrings(parts, d.summary);
  pushStrings(parts, d.blurb);
  pushStrings(parts, d.description);
  pushStrings(parts, d.technologies);
  pushStrings(parts, d.skills);
  pushStrings(parts, d.bullets);
  pushStrings(parts, d.highlights);
  pushStrings(parts, d.kind);

  if (d.roles) {
    d.roles.forEach((role) => {
      pushStrings(parts, role.title);
      pushStrings(parts, role.date);
      pushStrings(parts, role.bullets);
      pushStrings(parts, role.skills);
    });
  }

  return parts;
};

export const itemMatchesSearch = (item, query) => matchesSearch(query, ...getItemSearchText(item));

export const searchFileTree = (tree, query) => {
  const q = normalizeQuery(query);
  if (!q) return [];

  const results = [];

  const walk = (node, ancestorPath) => {
    for (const child of node.children ?? []) {
      if (itemMatchesSearch(child, q)) {
        results.push({
          item: child,
          pathIds: child.type === 'folder' ? [...ancestorPath, child.id] : ancestorPath,
        });
      }
      if (child.type === 'folder') {
        walk(child, [...ancestorPath, child.id]);
      }
    }
  };

  walk(tree, []);
  return results;
};

export const getPathLabel = (tree, pathIds) => {
  const labels = [tree.name];
  let node = tree;
  for (const id of pathIds) {
    const child = node.children?.find((c) => c.id === id);
    if (!child) break;
    labels.push(child.name.replace(/\.(project|exp|role|hobby)$/, ''));
    node = child;
  }
  return labels.join(' › ');
};
