import { type Subscription } from "@schorts/shared-kernel";
export declare class WindowSubscription implements Subscription {
    private subscriptions;
    connect(): void;
    subscribe(channel: string, event: string, handler: (payload: any) => void): void;
    unsubscribe(channel: string): void;
    disconnect(): void;
}
//# sourceMappingURL=window-subscription.d.ts.map