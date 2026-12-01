import type {Metadata} from "next";
import NavBar from "@/components/navbar";
import './globals.css'
import {Ubuntu} from "next/font/google";
import { extractAccessToken, PreprTrackingPixel } from '@preprio/toolkit/nextjs'
import { PreprRefresh } from '@preprio/toolkit/nextjs/live'
import { isPreview } from '@/prepr-env'

const ubuntu = Ubuntu({weight: ['400', '700'], subsets: ['latin']})

export const metadata: Metadata = {
  title: "Prepr Next.js complete starter",
  description: "Showing the power of personalization and A/B testing",
};

export default async function RootLayout({children,}: {children: React.ReactNode})
{
    const accessToken = extractAccessToken((process.env.PREPR_GRAPHQL_URL || 'https://graphql.prepr.io/ac_5e48636ec968b4fe9b7490b0fc4f7702e51873418ae2acbc58c6431d9fe27429')!)
    
  return (
      <html lang="en">
      <head>
        {accessToken && <PreprTrackingPixel id={accessToken} />}
      </head>
      <body className={ubuntu.className}>
        <NavBar/>
        {children}
        {/* Live preview: re-renders the route with the editor's unsaved changes
            while they type (see `normalizeQuery` in [[...slug]]/page.tsx), and
            refreshes it on save. */}
        {isPreview && <PreprRefresh enabled />}
      </body>
    </html>
  );
}
