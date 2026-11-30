"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function ViewItem({ id, name }: { id: string; name: string }) {
  useEffect(() => track("view_item", { item_id: id, item_name: name }), [id, name]);
  return null;
}
