import { type Subscription } from "@schorts/shared-kernel";

export class WindowSubscription implements Subscription {
  private subscriptions = new Map<string, Map<string, { handler: (payload: any) => void, wrapper: (e: Event) => void }>>();

  connect(): void {}

  subscribe(channel: string, event: string, handler: (payload: any) => void): void {
    const fullEvent = `${channel}:${event}`;

    if (!this.subscriptions.has(channel)) {
      this.subscriptions.set(channel, new Map());
    }

    const channelSubs = this.subscriptions.get(channel)!;

    if (!channelSubs.has(event)) {
      const wrapper = (e: Event) => {
        if (e instanceof CustomEvent) {
          handler(e.detail);
        }
      };

      channelSubs.set(event, { handler, wrapper });
      window.addEventListener(fullEvent, wrapper);
    }
  }

  unsubscribe(channel: string): void {
    if (this.subscriptions.has(channel)) {
      const channelSubs = this.subscriptions.get(channel)!;

      for (const [event, { wrapper }] of channelSubs) {
        const fullEvent = `${channel}:${event}`;

        window.removeEventListener(fullEvent, wrapper);
      }

      this.subscriptions.delete(channel);
    }
  }

  disconnect(): void {
    for (const channel of this.subscriptions.keys()) {
      this.unsubscribe(channel);
    }
  }
}
