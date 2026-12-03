import { Platform } from 'react-native';
import { Directory, File, Paths } from 'expo-file-system';

const PROOF_DIR_NAME = 'proof-photos';

function getProofDirectory(): Directory {
  const dir = new Directory(Paths.document, PROOF_DIR_NAME);
  if (!dir.exists) {
    dir.create({ idempotent: true, intermediates: true });
  }
  return dir;
}

/**
 * Copies a captured/picked image into the app's private document directory on native
 * so temporary OS cache cleanups never break saved proof photos.
 * On Web, returns the URI directly.
 */
export async function persistProofPhoto(sourceUri: string, itemId: string): Promise<string> {
  if (Platform.OS === 'web') {
    return sourceUri;
  }

  try {
    const dir = getProofDirectory();
    const safeId = itemId.replace(/[^a-zA-Z0-9_-]/g, '');
    const fileName = `proof_${safeId}_${Date.now()}.jpg`;
    const sourceFile = new File(sourceUri);
    const destFile = new File(dir, fileName);
    await sourceFile.copy(destFile);
    return destFile.uri;
  } catch {
    // Fallback to source URI if copy fails
    return sourceUri;
  }
}

export async function deleteProofPhotos(uris: string[]): Promise<void> {
  if (Platform.OS === 'web' || uris.length === 0) return;

  for (const uri of uris) {
    try {
      if (!uri.startsWith('file://')) continue;
      const file = new File(uri);
      if (file.exists) {
        file.delete();
      }
    } catch {
      // Ignore already-removed files
    }
  }
}
