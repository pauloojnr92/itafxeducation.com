"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CheckoutContent() {
  const params = useSearchParams();
  const plan = params.get("plan") || "practitioner";

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#040711", color: "#fff", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Checkout</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 24, maxWidth: 420, margin: "0 auto 24px" }}>
          You selected the <strong style={{ color: "#F97316" }}>{plan.charAt(0).toUpperCase() + plan.slice(1)}</strong> program. Enrollment will be available soon.
        </p>
        <Link href="/#plans" style={{ color: "#4D6FEF", textDecoration: "underline" }}>
          &larr; Back to Programs
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#040711" }} />}>
      <CheckoutContent />
    </Suspense>
  );
}
