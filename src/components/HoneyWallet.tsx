"use client";

import { useState } from "react";
import Link from "next/link";

export function HoneyWallet() {
  const [balance] = useState(12);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addAmount, setAddAmount] = useState(5);

  return (
    <>
      <div className="card-warm mx-auto max-w-lg text-center">
        <h2 className="mb-4 text-xl font-semibold text-amber-900">
          Honey Drop Wallet
        </h2>
        <p className="mb-6 text-amber-800">
          Fill up your Honey Jar with drops to feed and trade with Benji. Each
          one costs the same, and you can add as many as you want at a time.
        </p>
        <div className="mb-6 inline-flex items-center gap-3 rounded-2xl bg-amber-100 px-8 py-4">
          <span className="text-4xl">🍯</span>
          <div className="text-left">
            <p className="text-sm text-amber-600">Your balance</p>
            <p className="text-2xl font-bold text-amber-900">{balance} drops</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="btn-honey"
          >
            Add Honey
          </button>
          <Link href="/shop" className="rounded-full border-2 border-amber-500 px-6 py-2.5 font-medium text-amber-700 hover:bg-amber-50">
            Shop
          </Link>
        </div>
      </div>

      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="card-warm max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-4 text-lg font-semibold">Add Honey Drops</h3>
            <div className="mb-4 flex flex-wrap gap-2">
              {[5, 10, 20, 50].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setAddAmount(n)}
                  className={`rounded-full px-4 py-2 ${
                    addAmount === n
                      ? "bg-amber-500 text-white"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="mb-4 text-sm text-amber-700">
              You will add {addAmount} Honey Drops (sample—no payment).
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 rounded-full border border-amber-400 py-2 text-amber-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 btn-honey"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
