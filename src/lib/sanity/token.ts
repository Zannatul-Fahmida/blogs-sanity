import 'server-only';

export const token = process.env.SANITY_API_READ_TOKEN;

if (!token) {
  // Token is optional in development unless previewing drafts
}
