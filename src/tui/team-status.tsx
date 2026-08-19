import React from "react";
import { Text } from "ink";

interface Props {
  count: number; // number of active teammates
}

export function TeamStatus({ count }: Props) {
  if (count === 0) return null;

  const label = count === 1 ? "teammate" : "teammates";

  return (
    <Text dimColor>
      <Text color="magenta">●</Text> {count} {label}
    </Text>
  );
}
