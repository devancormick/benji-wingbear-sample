"use client";

import { useState } from "react";

const tabs = ["Following", "For You", "Hot"] as const;
const samplePosts = [
  { id: "1", author: "user1", text: "Just won Find the Honey! 🍯", likes: 24, comments: 3 },
  { id: "2", author: "benji_fan", text: "Benji said the cutest thing today.", likes: 56, comments: 8 },
  { id: "3", author: "honey_drop", text: "Weekly leaderboard #2. Prizes are real!", likes: 12, comments: 1 },
];

export default function HivePage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("For You");

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-amber-900">The Hive</h1>
      <p className="mb-8 text-amber-800">
        Community feed: game results, shared messages, and trending posts.
      </p>

      <div className="mb-6 flex gap-2 border-b border-amber-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`border-b-2 px-4 py-2 font-medium ${
              activeTab === tab
                ? "border-amber-500 text-amber-900"
                : "border-transparent text-amber-600 hover:text-amber-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {samplePosts.map((post) => (
          <article key={post.id} className="card-warm">
            <p className="text-sm text-amber-600">@{post.author}</p>
            <p className="mt-1 text-amber-900">{post.text}</p>
            <div className="mt-3 flex gap-4 text-sm text-amber-600">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
