import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {AppState} from '../models/types';

const DRIVE_UPLOAD_URL =
  'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const BACKUP_FILENAME = 'financial-freedom-tracker-backup.json';

let configured = false;

export const configureGoogleDrive = (): void => {
  if (configured) {
    return;
  }
  GoogleSignin.configure({
    scopes: [DRIVE_SCOPE],
    offlineAccess: true,
    // Replace with your Web Client ID from Google Cloud Console
    webClientId:
      'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
  });
  configured = true;
};

export const signInGoogle = async (): Promise<string> => {
  configureGoogleDrive();
  await GoogleSignin.hasPlayServices();
  const result = await GoogleSignin.signIn();
  const tokens = await GoogleSignin.getTokens();
  return tokens.accessToken;
};

export const signOutGoogle = async (): Promise<void> => {
  await GoogleSignin.signOut();
};

export const isGoogleSignedIn = async (): Promise<boolean> => {
  return GoogleSignin.hasPreviousSignIn();
};

export const uploadBackupToDrive = async (
  state: AppState,
): Promise<string> => {
  const accessToken = await signInGoogle();
  const json = JSON.stringify(state, null, 2);
  const boundary = 'fft_backup_boundary';
  const metadata = JSON.stringify({
    name: `${BACKUP_FILENAME}-${Date.now()}`,
    mimeType: 'application/json',
  });

  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${metadata}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json\r\n\r\n` +
    `${json}\r\n` +
    `--${boundary}--`;

  const response = await fetch(DRIVE_UPLOAD_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`Drive upload failed: ${response.status}`);
  }

  const data = (await response.json()) as {id: string};
  return data.id;
};

export const listDriveBackups = async (): Promise<
  {id: string; name: string; modifiedTime: string}[]
> => {
  const tokens = await GoogleSignin.getTokens();
  const q = encodeURIComponent(
    `name contains 'financial-freedom-tracker-backup' and trashed=false`,
  );
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)`,
    {headers: {Authorization: `Bearer ${tokens.accessToken}`}},
  );
  if (!response.ok) {
    throw new Error('Failed to list backups');
  }
  const data = (await response.json()) as {
    files: {id: string; name: string; modifiedTime: string}[];
  };
  return data.files ?? [];
};

export const downloadBackupFromDrive = async (
  fileId: string,
): Promise<AppState> => {
  const tokens = await GoogleSignin.getTokens();
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
    {headers: {Authorization: `Bearer ${tokens.accessToken}`}},
  );
  if (!response.ok) {
    throw new Error('Failed to download backup');
  }
  const json = await response.text();
  return JSON.parse(json) as AppState;
};

export const shouldAutoBackup = (
  lastBackupAt: string | undefined,
  intervalDays: number,
): boolean => {
  if (!lastBackupAt) {
    return true;
  }
  const daysSince =
    (Date.now() - new Date(lastBackupAt).getTime()) / (1000 * 60 * 60 * 24);
  return daysSince >= intervalDays;
};
