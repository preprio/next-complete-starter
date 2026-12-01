/**
 * The preview flag: gates the Prepr middleware, the toolbar and live preview.
 * Set `PREPR_ENV=preview` on deployments that use the GraphQL Preview access
 * token. Leave it unset in production.
 */
export const isPreview = process.env.PREPR_ENV === 'preview'
