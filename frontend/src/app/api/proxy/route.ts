import { auth } from "@/lib/auth-server";
import { headers } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return handleRequest(request, "GET");
}

export async function POST(request: NextRequest) {
  return handleRequest(request, "POST");
}

export async function PUT(request: NextRequest) {
  return handleRequest(request, "PUT");
}

export async function DELETE(request: NextRequest) {
  return handleRequest(request, "DELETE");
}

export async function PATCH(request: NextRequest) {
  return handleRequest(request, "PATCH");
}

async function handleRequest(request: NextRequest, method: string) {
  try {
    // Get the session from the request headers to retrieve the JWT
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get the target endpoint from the URL
    const { searchParams } = new URL(request.url);
    const endpoint = searchParams.get("endpoint");

    if (!endpoint) {
      return new Response(JSON.stringify({ error: "Missing endpoint parameter" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Forward the request to the backend API
    const backendResponse = await fetch(`${process.env.BACKEND_API_URL || "http://localhost:8000"}${endpoint}`, {
      method,
      headers: {
        "Authorization": `Bearer ${session.token}`, // Use session token
        "Content-Type": "application/json",
        // Forward any additional headers from the original request
        ...Object.fromEntries(request.headers.entries()),
      },
      body: method !== "GET" && method !== "HEAD" ? await request.text() : undefined,
    });

    // Return the response from the backend
    const responseBody = await backendResponse.text();

    return new Response(responseBody, {
      status: backendResponse.status,
      headers: {
        "Content-Type": "application/json",
        // Forward response headers from backend
        ...Object.fromEntries(backendResponse.headers.entries()),
      },
    });
  } catch (error) {
    console.error(`Proxy ${method} error:`, error);
    return new Response(JSON.stringify({ error: "Proxy request failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}