"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-caption text-accent/60">{"// fatal"}</p>
      <h1 className="text-display text-accent">&gt; signal lost</h1>
      <p className="text-body text-foreground/60">Something broke on our end.</p>
      {error.digest && <p className="text-caption text-foreground/30">ref {error.digest}</p>}
      <Button onClick={reset}>$ retry</Button>
    </section>
  );
}
