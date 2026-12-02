import { serverServices } from "@/composition/server/serverServices";

export const GET = (request: Request): Promise<Response> => serverServices().auth.handler(request);

export const POST = (request: Request): Promise<Response> => serverServices().auth.handler(request);
