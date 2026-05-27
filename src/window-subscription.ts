import type { Subscriber, MessageHandler, Subscription } from "@schorts/shared-kernel";

export class WindowSubscription implements Subscriber {
  private subscriptions = new Map<string, Map<string, Set<{ handler: MessageHandler, wrapper: (e: Event) => void }>>>();

  async subscribe<T = any>(
    channel: string,
    event: string,
    handler: MessageHandler<T>
  ): Promise<Subscription> {
    const fullEvent = `${channel}:${event}`;

    if (!this.subscriptions.has(channel)) {
      this.subscriptions.set(channel, new Map());
    }

    const channelSubs = this.subscriptions.get(channel)!;

    if (!channelSubs.has(event)) {
      channelSubs.set(event, new Set());
    }

    const eventSubs = channelSubs.get(event)!;

    const wrapper = (e: Event) => {
      if (e instanceof CustomEvent) {
        handler(e.detail);
      }
    };

    const subscription = { handler, wrapper };
    eventSubs.add(subscription);

    if (eventSubs.size === 1) {
      window.addEventListener(fullEvent, wrapper);
    }

    return {
      unsubscribe: () => {
        eventSubs.delete(subscription);

        if (eventSubs.size === 0) {
          window.removeEventListener(fullEvent, wrapper);
          channelSubs.delete(event);

          if (channelSubs.size === 0) {
            this.subscriptions.delete(channel);
          }
        }
      },
    };
  }
}
