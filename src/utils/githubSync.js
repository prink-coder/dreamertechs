const REPO_OWNER = 'prink-coder';
const REPO_NAME = 'dreamertechs';
const DEFAULT_BRANCH = 'main';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function fileToBase64Raw(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function getExistingFileSha(path, token, branch) {
  const res = await fetch(
    `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}?ref=${encodeURIComponent(branch)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
    }
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed reading ${path} from GitHub`);
  }
  const data = await res.json();
  return data.sha || null;
}

export async function uploadImageToGitHub(file, token, branch = DEFAULT_BRANCH) {
  const cleanName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const repoPath = `public/uploads/${cleanName}`;
  const base64Content = await fileToBase64Raw(file);
  const sha = await getExistingFileSha(repoPath, token, branch);

  const body = {
    message: `cms: upload image ${cleanName}`,
    content: base64Content,
    branch,
  };
  if (sha) body.sha = sha;

  const res = await fetch(
    `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Image upload to GitHub failed');
  }

  return `/uploads/${cleanName}`;
}

export async function commitContentToGitHub(contentObj, token, branch = DEFAULT_BRANCH) {
  const repoPath = 'public/site-content.json';
  const jsonText = JSON.stringify(contentObj, null, 2);
  const base64Content = toBase64Utf8(jsonText);
  const sha = await getExistingFileSha(repoPath, token, branch);

  const body = {
    message: 'cms: update website content from Admin Panel',
    content: base64Content,
    branch,
  };
  if (sha) body.sha = sha;

  const res = await fetch(
    `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to commit content to GitHub');
  }

  return res.json();
}