import { NextRequest, NextResponse } from "next/server";


export default function middleware(request: NextRequest) {
    const token = request.cookies.get("token");
    if (!token) {
        return NextResponse.redirect(new URL("/", request.url));
    }
}

export const config = {
    matcher: '/posts/:path*'
}