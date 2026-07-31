export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'production',
  'NEXT_PUBLIC_SANITY_DATASET'
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'dummy_project_id',
  'NEXT_PUBLIC_SANITY_PROJECT_ID'
);

export const studioUrl = '/studio';

export const useCdn = false;

function assertValue(value: string | undefined, defaultValue: string, envName: string): string {
  if (!value) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(`[CRITICAL] Missing required production environment variable: ${envName}`);
    }
    return defaultValue;
  }
  return value;
}
