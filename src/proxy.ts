import type { NextRequest } from 'next/server'
import { createPreprMiddleware } from '@preprio/toolkit/nextjs'
import { isPreview } from '@/prepr-env'

export function proxy(request: NextRequest) {
  return createPreprMiddleware(request, { preview: isPreview })
}
