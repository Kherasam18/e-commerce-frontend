"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Timer } from "lucide-react";

export function DealsSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="border-b border-border py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid lg:grid-cols-2">
            {/* Content */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5 text-sm text-destructive">
                <Timer className="h-4 w-4" />
                <span>Limited Time Offer</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
                Flash Sale: Up to 40% Off
              </h2>
              <p className="mt-4 text-muted-foreground">
                Get incredible savings on top-rated electronics. Premium gadgets
                at unbeatable prices. Hurry, deals end soon!
              </p>

              {/* Countdown */}
              <div className="mt-8 flex gap-4">
                <div className="flex flex-col items-center rounded-lg bg-secondary p-4">
                  <span className="text-3xl font-bold">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-muted-foreground">Hours</span>
                </div>
                <div className="flex flex-col items-center rounded-lg bg-secondary p-4">
                  <span className="text-3xl font-bold">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-muted-foreground">Minutes</span>
                </div>
                <div className="flex flex-col items-center rounded-lg bg-secondary p-4">
                  <span className="text-3xl font-bold">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-muted-foreground">Seconds</span>
                </div>
              </div>

              <Button className="mt-8 w-fit gap-2" size="lg">
                Shop Flash Sale
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Image placeholder */}
            <div className="relative flex items-center justify-center bg-secondary p-8 lg:p-12">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
              <div className="relative grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex h-32 w-32 items-center justify-center rounded-xl border border-border bg-card lg:h-40 lg:w-40"
                  >
                    <svg
                      className="h-12 w-12 text-muted-foreground/30"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
