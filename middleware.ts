import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { unsealData } from './lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Sadece /panel altındaki yolları kontrol et
  if (pathname.startsWith('/panel')) {
    // Login sayfasını hariç tut
    if (pathname === '/panel/login') {
      return NextResponse.next();
    }

    const token = request.cookies.get('panel_token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/panel/login', request.url));
    }

    const payload = await unsealData(token);

    if (!payload || !payload.authenticated) {
      // Token geçersizse temizle ve logine yönlendir
      const response = NextResponse.redirect(new URL('/panel/login', request.url));
      response.cookies.delete('panel_token');
      return response;
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/panel/:path*'],
};
