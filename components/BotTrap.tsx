import React from "react";
import { TRAP_FIELD } from "@/lib/security/bot-guard";

/** A field that people never see and screen readers skip. Bots that fill every field fill it. */
export function BotTrap() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}
    >
      <label>
        Leave this field empty
        <input name={TRAP_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Reads the trap field from the form that was just sent. */
export function trapValue(form: HTMLFormElement): string {
  return String(new FormData(form).get(TRAP_FIELD) ?? "");
}
