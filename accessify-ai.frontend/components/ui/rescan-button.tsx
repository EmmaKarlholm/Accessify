"use client"

import { RefreshCcw } from "lucide-react";
import { Button } from "./button";

export function RescanButton({ siteId }: {
    siteId: string
}) {
    return (
        <Button
              variant="outline"
              className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
              onClick={() => {
                  console.log("Rescan triggered")
                  //Add functionality to trigger a rescan
              }}
            >
              Rescan <RefreshCcw className="ml-2 h-4 w-4" />
            </Button>
    );
}