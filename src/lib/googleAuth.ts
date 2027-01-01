export interface GoogleUser {
  name: string;
  email: string;
  picture?: string;
}

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
}

interface GoogleCodeClient {
  requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: GoogleTokenResponse) => void;
          }) => GoogleCodeClient;
        };
      };
    };
  }
}

const GIS_SRC = 'https://accounts.google.com/gsi/client';

export const GOOGLE_CLIENT_ID = (
  import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined
)?.trim();

export const isGoogleAuthConfigured = Boolean(GOOGLE_CLIENT_ID);

let scriptPromise: Promise<void> | null = null;

function loadGoogleScript(): Promise<void> {
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Could not load Google Sign-In')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = GIS_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load Google Sign-In script.'));
    document.head.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Opens the real Google OAuth popup using Google Identity Services
 * and resolves with the signed-in user's name, email, and avatar.
 */
export async function signInWithGooglePopup(): Promise<GoogleUser> {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error(
      'Google Sign-In needs VITE_GOOGLE_CLIENT_ID set in your .env file. See .env.example for setup steps.'
    );
  }

  await loadGoogleScript();

  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2) {
    throw new Error('Google Sign-In failed to initialize. Please try again.');
  }

  return new Promise<GoogleUser>((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      callback: async (response) => {
        if (response.error || !response.access_token) {
          reject(new Error(response.error || 'Google sign-in was cancelled.'));
          return;
        }

        try {
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
              Authorization: `Bearer ${response.access_token}`,
            },
          });
          if (!res.ok) {
            throw new Error('Could not fetch your Google profile.');
          }
          const profile = (await res.json()) as {
            name?: string;
            email?: string;
            picture?: string;
          };
          if (!profile.email) {
            throw new Error('Google did not return an email address.');
          }
          resolve({
            name: profile.name || profile.email.split('@')[0],
            email: profile.email,
            picture: profile.picture,
          });
        } catch (err) {
          reject(err instanceof Error ? err : new Error('Google sign-in failed.'));
        }
      },
    });

    client.requestAccessToken({ prompt: 'select_account' });
  });
}
