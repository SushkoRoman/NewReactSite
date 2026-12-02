import React from "react";
import StorefrontShell from "../layouts/StorefrontShell";
import { StoreProfile } from "../components/storefront";

export default function ProfilePage() {
  return (
    <StorefrontShell>
      <StoreProfile />
    </StorefrontShell>
  );
}
