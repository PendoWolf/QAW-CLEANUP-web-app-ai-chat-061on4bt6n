import type { NewTrip } from "../api/trips";

// Pendo Track Events. The Pendo agent attaches the visitor and account to every event, so
// properties only describe the action itself. Event names must match the track types
// registered in Pendo exactly.
export const TRACK_EVENTS = {
  tripCreated: "Trip created",
  tripRemoved: "Trip removed",
  tripUpdated: "Trip updated",
  signedIn: "Signed in",
  signedOut: "Signed out",
  profileSaved: "Profile saved",
  assistantReplied: "Assistant replied",
} as const;

export type TrackEventName = (typeof TRACK_EVENTS)[keyof typeof TRACK_EVENTS];

export type TrackProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: TrackEventName, properties: TrackProperties = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch (e) {
    console.warn(`Pendo track event "${eventName}" failed`, e);
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** The number of days a trip covers, counting the start and end dates. */
export function tripLengthDays(trip: Pick<NewTrip, "startDate" | "endDate">): number {
  const days = Math.round((Date.parse(trip.endDate) - Date.parse(trip.startDate)) / DAY_MS) + 1;
  return Number.isFinite(days) ? days : 0;
}
