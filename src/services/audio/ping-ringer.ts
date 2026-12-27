// src/services/audio/ping-ringer.ts

/**
 * JUCaptain — Ping Ringer
 *
 * Purpose:
 * - Plays a short notification/ringing sound for incoming jobs.
 * - Can be started when a new ride/order/delivery request arrives.
 * - Can be stopped when the captain accepts, rejects, or the request expires.
 *
 * This service is intentionally independent from the UI.
 * UI/components can import:
 *
 *   import {
 *     startPingRinger,
 *     stopPingRinger,
 *     playPingOnce,
 *   } from "@/services/audio/ping-ringer";
 */

let audioContext: AudioContext | null = null;
let oscillator: OscillatorNode | null = null;
let gainNode: GainNode | null = null;

let ringing = false;
let intervalId: ReturnType<typeof setInterval> | null = null;

const DEFAULT_INTERVAL_MS = 1800;
const DEFAULT_FREQUENCY = 880;
const DEFAULT_DURATION_MS = 180;

/**
 * Get or create the browser AudioContext.
 *
 * Browsers generally require audio to be started after a user
 * interaction. Calling this from a button/login/dashboard interaction
 * is therefore recommended before starting continuous ringing.
 */
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  const AudioContextClass =
    window.AudioContext ||
    (
      window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }
    ).webkitAudioContext;

  if (!AudioContextClass) {
    console.warn("Web Audio API is not supported by this browser.");
    return null;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  return audioContext;
}

/**
 * Resume AudioContext when the browser has suspended it.
 */
async function resumeAudioContext(): Promise<AudioContext | null> {
  const context = getAudioContext();

  if (!context) {
    return null;
  }

  try {
    if (context.state === "suspended") {
      await context.resume();
    }
  } catch (error) {
    console.error("Unable to resume audio context:", error);
    return null;
  }

  return context;
}

/**
 * Plays one short ping.
 */
export async function playPingOnce(
  frequency: number = DEFAULT_FREQUENCY,
  durationMs: number = DEFAULT_DURATION_MS,
): Promise<void> {
  const context = await resumeAudioContext();

  if (!context) {
    return;
  }

  try {
    const oscillatorNode = context.createOscillator();
    const gain = context.createGain();

    oscillatorNode.type = "sine";
    oscillatorNode.frequency.setValueAtTime(
      frequency,
      context.currentTime,
    );

    const startTime = context.currentTime;
    const endTime = startTime + durationMs / 1000;

    /**
     * Smooth attack and release prevents clicking/popping sounds.
     */
    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.exponentialRampToValueAtTime(
      0.22,
      startTime + 0.025,
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      endTime,
    );

    oscillatorNode.connect(gain);
    gain.connect(context.destination);

    oscillatorNode.start(startTime);
    oscillatorNode.stop(endTime + 0.01);

    oscillatorNode.onended = () => {
      try {
        oscillatorNode.disconnect();
        gain.disconnect();
      } catch {
        // Already disconnected.
      }
    };
  } catch (error) {
    console.error("Unable to play ping sound:", error);
  }
}

/**
 * Plays a two-tone notification ping.
 *
 * This gives incoming Captain requests a more noticeable sound
 * than a single oscillator tone.
 */
export async function playNotificationPing(): Promise<void> {
  const context = await resumeAudioContext();

  if (!context) {
    return;
  }

  try {
    const firstOscillator = context.createOscillator();
    const secondOscillator = context.createOscillator();

    const firstGain = context.createGain();
    const secondGain = context.createGain();

    const startTime = context.currentTime;

    const firstDuration = 0.16;
    const secondStart = startTime + 0.18;
    const secondDuration = 0.22;

    firstOscillator.type = "sine";
    secondOscillator.type = "sine";

    firstOscillator.frequency.setValueAtTime(
      880,
      startTime,
    );

    secondOscillator.frequency.setValueAtTime(
      1175,
      secondStart,
    );

    firstGain.gain.setValueAtTime(0.0001, startTime);
    firstGain.gain.exponentialRampToValueAtTime(
      0.25,
      startTime + 0.025,
    );
    firstGain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + firstDuration,
    );

    secondGain.gain.setValueAtTime(0.0001, secondStart);
    secondGain.gain.exponentialRampToValueAtTime(
      0.25,
      secondStart + 0.025,
    );
    secondGain.gain.exponentialRampToValueAtTime(
      0.0001,
      secondStart + secondDuration,
    );

    firstOscillator.connect(firstGain);
    firstGain.connect(context.destination);

    secondOscillator.connect(secondGain);
    secondGain.connect(context.destination);

    firstOscillator.start(startTime);
    firstOscillator.stop(startTime + firstDuration + 0.01);

    secondOscillator.start(secondStart);
    secondOscillator.stop(secondStart + secondDuration + 0.01);

    firstOscillator.onended = () => {
      try {
        firstOscillator.disconnect();
        firstGain.disconnect();
      } catch {
        // Already disconnected.
      }
    };

    secondOscillator.onended = () => {
      try {
        secondOscillator.disconnect();
        secondGain.disconnect();
      } catch {
        // Already disconnected.
      }
    };
  } catch (error) {
    console.error(
      "Unable to play notification ping:",
      error,
    );
  }
}

/**
 * Start continuous incoming-job ringing.
 *
 * Calling startPingRinger() multiple times will NOT create
 * multiple ringing intervals.
 */
export async function startPingRinger(
  intervalMs: number = DEFAULT_INTERVAL_MS,
): Promise<void> {
  if (ringing) {
    return;
  }

  const context = await resumeAudioContext();

  if (!context) {
    return;
  }

  ringing = true;

  await playNotificationPing();

  intervalId = setInterval(() => {
    if (!ringing) {
      return;
    }

    void playNotificationPing();
  }, Math.max(intervalMs, 500));
}

/**
 * Stop continuous ringing.
 */
export function stopPingRinger(): void {
  ringing = false;

  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  stopCurrentTone();
}

/**
 * Stop any currently running oscillator.
 */
function stopCurrentTone(): void {
  try {
    if (oscillator) {
      oscillator.stop();
    }
  } catch {
    // Oscillator may already be stopped.
  }

  try {
    oscillator?.disconnect();
  } catch {
    // Already disconnected.
  }

  try {
    gainNode?.disconnect();
  } catch {
    // Already disconnected.
  }

  oscillator = null;
  gainNode = null;
}

/**
 * Returns whether the ringer is currently active.
 */
export function isPingRingerActive(): boolean {
  return ringing;
}

/**
 * Resume audio after a browser interaction.
 *
 * Useful for Captain dashboard initialization:
 *
 *   await initializePingRingerAudio();
 */
export async function initializePingRingerAudio(): Promise<boolean> {
  const context = await resumeAudioContext();

  return context !== null && context.state === "running";
}

/**
 * Completely close the AudioContext.
 *
 * Normally this does not need to be called during normal app usage.
 * It can be useful when the application is being destroyed.
 */
export async function disposePingRinger(): Promise<void> {
  stopPingRinger();

  if (audioContext) {
    try {
      await audioContext.close();
    } catch {
      // Context may already be closed.
    }

    audioContext = null;
  }
}

/**
 * Default export for convenience.
 */
const pingRinger = {
  start: startPingRinger,
  stop: stopPingRinger,
  playOnce: playPingOnce,
  playNotification: playNotificationPing,
  isActive: isPingRingerActive,
  initialize: initializePingRingerAudio,
  dispose: disposePingRinger,
};

export default pingRinger;