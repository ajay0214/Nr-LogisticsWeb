export async function GET(request, { params }) {
  const { trackingNumber } = await params;
  const { searchParams } = new URL(request.url);
  const carrier = searchParams.get("carrier") || "auto";
  const upstreamUrl = process.env.TRACKING_API_URL;

  if (!upstreamUrl) {
    return Response.json(
      {
        message:
          "Tracking backend is not configured. Set TRACKING_API_URL to enable live shipment tracking.",
        trackingNumber,
        carrier,
      },
      { status: 503 },
    );
  }

  const url = new URL(upstreamUrl);
  url.searchParams.set("trackingNumber", trackingNumber);
  url.searchParams.set("carrier", carrier);

  const response = await fetch(url, { cache: "no-store" });
  const data = await response.json();

  return Response.json(data, { status: response.status });
}
