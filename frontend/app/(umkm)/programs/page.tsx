"use client";

import { useState } from "react";
import Program from "../components/Program";
import ApplicationModal from "../components/ApplicationModal";

export default function ProgramsPage() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const programs = [
    {
      id: 1,
      name: "Kredit Usaha Rakyat (KUR)",
      interest_rate: 5,
      max_amount: 5_000_000,
      max_tenor: 6,
    },
    {
      id: 2,
      name: "Kredit Usaha Rakyat (KUR) 2",
      interest_rate: 5,
      max_amount: 2_000_000,
      max_tenor: 6,
    },
    {
      id: 3,
      name: "Kredit Usaha Rakyat (KUR) 3",
      interest_rate: 5,
      max_amount: 6_000_000,
      max_tenor: 6,
    },
  ];
  return (
    <>
      <div>
        <div className="p-6 grid grid-cols-1 gap-3">
          {programs.map((p) => (
            <Program
              data={p}
              onClick={() => setOpen({ ...open, application: true })}
            />
          ))}
        </div>
      </div>
      {open.application && (
        <ApplicationModal
          id={1}
          close={() => setOpen({ ...open, application: false })}
        />
      )}
    </>
  );
}
