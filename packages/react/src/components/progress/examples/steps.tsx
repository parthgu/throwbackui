"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Progress, ProgressLabel, ProgressValue } from "@throwbackui/react/progress";

const total = 8;

export default function ProgressSteps() {
  const [done, setDone] = useState(3);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress value={done} max={total} getAriaValueText={() => `${done} of ${total} lessons`}>
        <ProgressLabel>Spanish for travel</ProgressLabel>
        <ProgressValue>{() => `${done} of ${total} lessons`}</ProgressValue>
      </Progress>
      <Button variant="secondary" onClick={() => setDone(done < total ? done + 1 : 0)}>
        {done < total ? "Finish a lesson" : "Start again"}
      </Button>
    </div>
  );
}
