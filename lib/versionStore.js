let versions = [];
let lastContent = "";

export function getVersions() {
  return versions;
}

export function getLastContent() {
  return lastContent;
}

export function addVersion(version, newContent) {
  versions = [version, ...versions];
  lastContent = newContent;
}
