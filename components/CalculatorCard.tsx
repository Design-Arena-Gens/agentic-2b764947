"use client";

import { ReactNode } from "react";

interface CalculatorCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function CalculatorCard({ title, description, children }: CalculatorCardProps) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="calculator">{children}</div>
    </div>
  );
}
