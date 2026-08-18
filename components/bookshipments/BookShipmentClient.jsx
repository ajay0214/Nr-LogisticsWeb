"use client";

import dynamic from "next/dynamic";

const BookShipment = dynamic(() => import("./bookshipments"), {
  ssr: false,
  loading: () => (
    <main className="site-main section section--light page-top">
      <div className="container center">
        <p>Loading booking form...</p>
      </div>
    </main>
  ),
});

export default function BookShipmentClient() {
  return <BookShipment />;
}
