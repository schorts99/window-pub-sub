import { Publisher } from "@schorts/shared-kernel";

export class WindowPublisher implements Publisher {
  async publish(channel: string, event: string, payload: any): Promise<void> {
    const fullEvent = `${channel}:${event}`;

    window.dispatchEvent(new CustomEvent(fullEvent, { detail: payload }));
  }
}
