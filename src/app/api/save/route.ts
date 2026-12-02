import { serverServices } from "@/composition/server/serverServices";

export const GET = (request: Request): Promise<Response> => serverServices().saveApi.GET(request);

export const PUT = (request: Request): Promise<Response> => serverServices().saveApi.PUT(request);
