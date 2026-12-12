
export default {
  async fetch(request, env) {
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json({
        success: true,
        service: "DEMON ACCOUNT",
        status: "online",
        version: "1.0.0"
      }, { headers });
    }

    return Response.json({
      success: false,
      message: "DEMON API is running"
    }, { status: 404, headers });
  }
};

