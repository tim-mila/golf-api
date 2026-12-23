import { type NextRequest } from "next/server";
import { getApiClient } from "@/lib/api/server";
import {
  courseDelete,
  courseGet,
  coursePatch,
} from "@/lib/api/generated/sdk.gen";
import type { PatchCourseRequest } from "@/lib/api/generated/types.gen";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const client = await getApiClient().catch(() => null);
  if (!client) {
    return new Response(null, { status: 401 });
  }

  const { id } = await params;
  const { data, error, response } = await courseGet({ client, path: { id } });
  if (!response) {
    return new Response(null, { status: 502 });
  }
  return Response.json(data ?? error, { status: response.status });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const client = await getApiClient().catch(() => null);
  if (!client) {
    return new Response(null, { status: 401 });
  }

  const { id } = await params;
  const body: PatchCourseRequest = await req.json();
  const { data, error, response } = await coursePatch({
    client,
    path: { id },
    body,
  });
  if (!response) {
    return new Response(null, { status: 502 });
  }
  return Response.json(data ?? error, { status: response.status });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const client = await getApiClient().catch(() => null);
  if (!client) {
    return new Response(null, { status: 401 });
  }

  const { id } = await params;
  const { response } = await courseDelete({ client, path: { id } });
  if (!response) {
    return new Response(null, { status: 502 });
  }
  return new Response(null, { status: response.status });
}
