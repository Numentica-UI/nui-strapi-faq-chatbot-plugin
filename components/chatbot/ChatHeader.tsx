"use client";

export default function ChatHeader() {
  return (
    <div className="flex items-start justify-between p-4 border-b bg-gray-50 rounded-t-2xl">
      <div className="flex gap-3">
        <div className="h-8 w-8 rounded-full  flex items-center justify-center text-white text-3xl pt-2">
          🤖
        </div>
        <div>
          <p className="font-semibold">How can I help you today?</p>
          <p className="text-sm text-gray-500">
            Instant answers from our help center
          </p>
        </div>
      </div>

      <button className="text-gray-400 hover:text-gray-600">✕</button>
    </div>
  );
}
