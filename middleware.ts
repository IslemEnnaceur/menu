import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  // 1. Protect Admin Routes (Supabase Auth)
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
     let response = NextResponse.next({ request: { headers: request.headers } })
     
     const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
     const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
     
     if (supabaseUrl && supabaseAnonKey) {
        const supabase = createServerClient(
            supabaseUrl,
            supabaseAnonKey,
            {
              cookies: {
                getAll: () => request.cookies.getAll(),
                setAll: (cookiesToSet) => {
                  cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                  response = NextResponse.next({ request })
                  cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
                },
              },
            }
          )

          const { data: { user } } = await supabase.auth.getUser()
          if (!user) {
            return NextResponse.redirect(new URL('/admin/login', request.url))
          }
     }
      return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/dashboard/:path*'],
}
