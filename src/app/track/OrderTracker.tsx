"use client";

import { useState } from "react";
import { Search, Package, Clock, CheckCircle, AlertCircle, Truck, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUSINESS_INFO } from "@/lib/constants";
import type { OrderStatusKey } from "@/types";

interface OrderResult {
  orderId: string;
  customerName: string;
  type: "custom" | "repair" | "purchase";
  status: OrderStatusKey;
  statusHistory: { status: OrderStatusKey; timestamp: string; note?: string }[];
  createdAt: string;
}

// Demo orders for testing
const DEMO_ORDERS: Record<string, OrderResult> = {
  "KTB-2024-001": {
    orderId: "KTB-2024-001",
    customerName: "Priya S.",
    type: "custom",
    status: "quality-check",
    statusHistory: [
      { status: "received", timestamp: "2024-12-01T10:00:00", note: "Custom bridal necklace order received" },
      { status: "in-progress", timestamp: "2024-12-05T14:30:00", note: "Design finalized, artisan assigned" },
      { status: "quality-check", timestamp: "2024-12-18T11:00:00", note: "Final polishing and hallmark verification" },
    ],
    createdAt: "2024-12-01T10:00:00",
  },
  "KTB-2024-002": {
    orderId: "KTB-2024-002",
    customerName: "Rajesh P.",
    type: "repair",
    status: "ready",
    statusHistory: [
      { status: "received", timestamp: "2024-12-10T09:00:00", note: "Chain repair — broken clasp" },
      { status: "in-progress", timestamp: "2024-12-11T15:00:00", note: "Repair in progress" },
      { status: "quality-check", timestamp: "2024-12-12T10:00:00", note: "Clasp replaced, checking strength" },
      { status: "ready", timestamp: "2024-12-12T16:00:00", note: "Ready for pickup! Visit us anytime." },
    ],
    createdAt: "2024-12-10T09:00:00",
  },
};

const STATUS_CONFIG: Record<OrderStatusKey, { label: string; Icon: typeof Package; color: string }> = {
  received: { label: "Order Received", Icon: Package, color: "text-blue-600" },
  "in-progress": { label: "In Progress", Icon: Wrench, color: "text-orange-600" },
  "quality-check": { label: "Quality Check", Icon: Search, color: "text-purple-600" },
  ready: { label: "Ready for Pickup", Icon: CheckCircle, color: "text-green-600" },
  delivered: { label: "Delivered", Icon: Truck, color: "text-green-700" },
};

const ALL_STATUSES: OrderStatusKey[] = ["received", "in-progress", "quality-check", "ready", "delivered"];

export default function OrderTracker() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setNotFound(false);
    setResult(null);

    // Simulate API call — in production this calls /api/track
    await new Promise((resolve) => setTimeout(resolve, 800));

    const order = DEMO_ORDERS[orderId.toUpperCase().trim()];
    if (order) {
      setResult(order);
    } else {
      setNotFound(true);
    }
    setLoading(false);
  };

  return (
    <div>
      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-6 sm:mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter Order ID (e.g., KTB-2024-001)"
            className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 border border-warm-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-gold-300 focus:border-gold-400 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gold-600 hover:bg-gold-700 disabled:bg-gold-300 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            <Search size={16} />
            <span className="hidden sm:inline">{loading ? "Searching..." : "Track"}</span>
          </button>
        </div>
        <p className="text-xs text-warm-gray-400 mt-2">
          Demo IDs: KTB-2024-001, KTB-2024-002
        </p>
      </form>

      {/* Not Found */}
      {notFound && (
        <div className="text-center py-8 bg-white rounded-xl border border-warm-gray-100">
          <AlertCircle size={40} className="text-warm-gray-300 mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-warm-gray-700 mb-2">
            Order Not Found
          </h3>
          <p className="text-sm text-warm-gray-500 mb-4">
            We couldn&apos;t find an order with ID &quot;{orderId}&quot;. Please check the ID and try again.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I'm trying to track my order but couldn't find it. My reference is: ${orderId}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors"
          >
            Contact us on WhatsApp for help
          </a>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="bg-white rounded-xl border border-warm-gray-100 overflow-hidden">
          {/* Order Header */}
          <div className="p-4 sm:p-5 border-b border-warm-gray-100 bg-warm-gray-50">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-semibold text-warm-gray-800 text-sm sm:text-base">{result.orderId}</h3>
                <p className="text-xs text-warm-gray-500">
                  {result.type === "custom" && "Custom Order"}
                  {result.type === "repair" && "Repair"}
                  {result.type === "purchase" && "Purchase"} • {result.customerName}
                </p>
              </div>
              <div className={cn("flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold", 
                result.status === "ready" || result.status === "delivered" ? "bg-green-100 text-green-700" : "bg-gold-100 text-gold-800"
              )}>
                {(() => { const cfg = STATUS_CONFIG[result.status]; return <><cfg.Icon size={14} /> {cfg.label}</>; })()}
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="p-4 sm:p-5">
            <h4 className="text-sm font-semibold text-warm-gray-700 mb-4">Status Timeline</h4>
            <div className="relative">
              {ALL_STATUSES.map((status, index) => {
                const historyEntry = result.statusHistory.find((h) => h.status === status);
                const isCompleted = !!historyEntry;
                const isCurrent = result.status === status;
                const cfg = STATUS_CONFIG[status];

                return (
                  <div key={status} className="flex gap-3 sm:gap-4 pb-5 sm:pb-6 last:pb-0 relative">
                    {/* Line */}
                    {index < ALL_STATUSES.length - 1 && (
                      <div className={cn(
                        "absolute left-[13px] sm:left-[15px] top-8 w-0.5 h-[calc(100%-20px)]",
                        isCompleted ? "bg-gold-400" : "bg-warm-gray-200"
                      )} />
                    )}

                    {/* Dot */}
                    <div className={cn(
                      "w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 z-10",
                      isCompleted ? "bg-gold-100" : "bg-warm-gray-100",
                      isCurrent && "ring-2 ring-gold-400"
                    )}>
                      <cfg.Icon size={13} className={isCompleted ? cfg.color : "text-warm-gray-400"} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-sm font-medium",
                        isCompleted ? "text-warm-gray-800" : "text-warm-gray-400"
                      )}>
                        {cfg.label}
                      </p>
                      {historyEntry && (
                        <>
                          <p className="text-xs text-warm-gray-500 mt-0.5">
                            {new Date(historyEntry.timestamp).toLocaleDateString("en-IN", {
                              day: "numeric", month: "short", year: "numeric",
                              hour: "2-digit", minute: "2-digit",
                            })}
                          </p>
                          {historyEntry.note && (
                            <p className="text-xs text-warm-gray-600 mt-1 bg-warm-gray-50 px-2 py-1 rounded inline-block">
                              {historyEntry.note}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Help Footer */}
          <div className="p-3.5 sm:p-4 bg-warm-gray-50 border-t border-warm-gray-100 text-center">
            <p className="text-xs text-warm-gray-500 mb-2">
              Questions about your order?
            </p>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I have a question about my order ${result.orderId}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-medium text-green-700 hover:text-green-800"
            >
              Chat with us on WhatsApp →
            </a>
          </div>
        </div>
      )}

      {/* Info Box */}
      {!result && !notFound && (
        <div className="bg-gold-50 rounded-xl border border-gold-100 p-4 sm:p-5">
          <h3 className="font-display text-base font-semibold text-warm-gray-800 mb-2">
            How it works
          </h3>
          <ul className="space-y-2 text-sm text-warm-gray-600">
            <li className="flex gap-2">
              <span className="text-gold-500">1.</span>
              When you place a custom order or repair, we give you a tracking ID (e.g., KTB-2024-001)
            </li>
            <li className="flex gap-2">
              <span className="text-gold-500">2.</span>
              Enter that ID above to see the current status of your piece
            </li>
            <li className="flex gap-2">
              <span className="text-gold-500">3.</span>
              We update the status at each stage so you always know where your jewellery is
            </li>
            <li className="flex gap-2">
              <span className="text-gold-500">4.</span>
              You&apos;ll receive a WhatsApp notification when your order is ready for pickup
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
