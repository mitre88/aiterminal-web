"use client";

import { useState } from "react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "How do I set up SSH on my Mac?",
    answer:
      "On your Mac, go to System Settings > General > Sharing and enable Remote Login. This starts the SSH server. Note the username and IP address shown — you will need these to connect from AI Terminal.",
  },
  {
    question: "What is the default SSH port?",
    answer:
      "The default SSH port is 22. AI Terminal uses port 22 unless you specify otherwise. If your Mac SSH is configured on a different port, enter it when adding the connection.",
  },
  {
    question: "How do I use the QR code feature?",
    answer:
      "You can scan a QR code either to fill in an SSH connection or to pair with Mac Mirror over your local network. In Mac Mirror setup, copy the local setup command from AI Terminal and paste it into Terminal.app on your Mac — the app briefly serves the bundled installer script over local Wi-Fi with a one-time token and SHA-256 check. When the Companion starts, paste its aiterminal-ws:// pairing link into AI Terminal (or scan the QR code if a QR generator is installed on your Mac). TLS pairings pin the Companion certificate fingerprint before sending the single-use token.",
  },
  {
    question: "My connection keeps timing out. What do I do?",
    answer:
      "Check that your iPhone and Mac are on the same network (or that your Mac is accessible from your network). Verify SSH is enabled on your Mac in System Settings > General > Sharing > Remote Login. Check that no firewall is blocking port 22. Try pinging your Mac's IP from another device to confirm connectivity.",
  },
  {
    question: "Can I connect over cellular (not just Wi-Fi)?",
    answer:
      "Yes, if your Mac has a public IP address or you use a service like Tailscale, you can connect from anywhere. For home Macs behind NAT, you may need to configure port forwarding on your router.",
  },
  {
    question: "Where are my saved connections stored?",
    answer:
      "All saved connections are stored locally on your iPhone using SwiftData. They are never uploaded to any cloud service or server. This data is included in encrypted iCloud backups only if you have iCloud Backup enabled.",
  },
  {
    question: "How do I change the terminal theme?",
    answer:
      "Tap the Settings tab (gear icon) in AI Terminal. Under Appearance, you can choose from 11 color themes: Classic, Amber, Matrix, Dracula, Solarized, Nord, Catppuccin, One Dark, Monokai, Tokyo Night, and Gruvbox. Changes apply instantly.",
  },
  {
    question: "How do I add command snippets?",
    answer:
      "In the terminal view, tap the navigation title menu and choose Snippets (bookmark icon). On an open iPhone Duo, you can also browse snippets in the side panel beside the terminal. Add new snippets with a name and command, and tap any saved snippet to insert it into the command bar so you can review or edit it before sending.",
  },
  {
    question: "Does AI Terminal support SSH key authentication?",
    answer:
      "Yes. Starting with version 1.2, you can generate an Ed25519 SSH key pair directly on your iPhone, copy the public key to your server, and sign in without a password. The private key stays securely in the iOS Keychain.",
  },
  {
    question: "What iOS version is required?",
    answer: "AI Terminal requires an iPhone with iOS 26 or later.",
  },
];

const TROUBLESHOOTING_STEPS = [
  {
    title: "Check SSH is enabled on Mac",
    description:
      "System Settings > General > Sharing > Remote Login must be turned ON. Note the SSH command shown — it contains your username and IP address.",
  },
  {
    title: "Verify network connectivity",
    description:
      "Your iPhone and Mac must be on the same Wi-Fi network (or Mac must be reachable over the internet). Open Safari and try to load a webpage to confirm your iPhone has internet/network access.",
  },
  {
    title: "Check firewall settings",
    description:
      "On your Mac, go to System Settings > Network > Firewall. If the firewall is on, ensure it is not blocking incoming SSH connections on port 22.",
  },
  {
    title: "Use the correct IP address",
    description:
      "Mac IP addresses can change. On your Mac, go to System Settings > Wi-Fi > your network > Details to find the current local IP address. Or use the QR code feature to avoid IP address errors entirely.",
  },
  {
    title: "Restart the SSH service",
    description:
      "On your Mac, turn Remote Login off and back on in System Settings > General > Sharing. This restarts the SSH daemon and can resolve connection issues.",
  },
  {
    title: "Update AI Terminal",
    description:
      "Check the App Store for updates to AI Terminal. Updates contain bug fixes and connection improvements.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[rgba(0,255,65,0.15)] rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left text-[#E0E0E0] font-medium hover:bg-[rgba(0,255,65,0.03)] transition-colors"
      >
        <span className="pr-4">{question}</span>
        <span className={`text-[#00FF41] text-xl transition-transform flex-shrink-0 ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      {open && (
        <div className="px-5 pb-4 pt-0">
          <p className="text-[#888] leading-7 text-sm">{answer}</p>
        </div>
      )}
    </div>
  );
}

function ContactSupport() {
  const topics = [
    { label: "Connection issues", subject: "AI Terminal 1.2 — Connection issue" },
    { label: "Bug report", subject: "AI Terminal 1.2 — Bug report" },
    { label: "Feature request", subject: "AI Terminal 1.2 — Feature request" },
    { label: "Privacy question", subject: "AI Terminal 1.2 — Privacy question" },
  ];

  return (
    <div className="p-6 sm:p-8 rounded-xl border border-[rgba(0,255,65,0.25)] bg-[rgba(0,255,65,0.03)] space-y-5">
      <p className="text-[#888] text-sm leading-6">
        Because AI Terminal does not run backend servers or collect form data,
        support requests are handled directly by email. Clicking a link below
        opens your default email app — no message is submitted on this website.
      </p>
      <div className="flex flex-wrap gap-3">
        {topics.map((topic) => (
          <a
            key={topic.label}
            href={`mailto:support@nextechia.com?subject=${encodeURIComponent(topic.subject)}`}
            className="inline-flex items-center px-4 py-2 rounded-lg border border-[rgba(0,255,65,0.35)] bg-[rgba(0,255,65,0.06)] text-[#00FF41] text-sm hover:bg-[rgba(0,255,65,0.14)] transition-colors"
          >
            {topic.label} &rarr;
          </a>
        ))}
      </div>
      <div className="pt-2 border-t border-[rgba(0,255,65,0.12)]">
        <a
          href="mailto:support@nextechia.com"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[rgba(0,255,65,0.5)] bg-[rgba(0,255,65,0.08)] text-[#00FF41] font-bold hover:bg-[rgba(0,255,65,0.15)] transition-all"
        >
          &gt; Email support@nextechia.com
        </a>
        <p className="mt-3 text-[#555] text-xs">
          Include your iOS version, macOS/Linux version, and whether you are
          connecting over SSH or Mac Mirror (never send passwords or private keys).
        </p>
      </div>
    </div>
  );
}

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] font-mono">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-[#00FF41] text-sm hover:underline opacity-70 hover:opacity-100 transition-opacity"
          >
            &larr; Back to AI Terminal
          </Link>
          <h1 className="mt-8 text-4xl sm:text-5xl font-bold text-[#E0E0E0]">
            Support
          </h1>
          <p className="mt-3 text-[#888]">
            Having trouble connecting? We are here to help.
          </p>
        </div>

        {/* Quick info */}
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          {[
            { label: "Version", value: "1.2" },
            { label: "Min iOS", value: "26.0+" },
            { label: "Response time", value: "24-48h" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-lg border border-[rgba(0,255,65,0.15)] bg-[rgba(0,255,65,0.02)] text-center"
            >
              <p className="text-[#00FF41] font-bold text-xl">{item.value}</p>
              <p className="text-[#555] text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#E0E0E0] mb-2">
            FAQ
          </h2>
          <p className="text-[#555] text-sm mb-8">
            Common questions about SSH setup and AI Terminal
          </p>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#E0E0E0] mb-2">
            Troubleshooting
          </h2>
          <p className="text-[#555] text-sm mb-8">
            Connection not working? Follow these steps in order.
          </p>
          <div className="space-y-6">
            {TROUBLESHOOTING_STEPS.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[rgba(0,255,65,0.4)] text-[#00FF41] text-sm font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-[#E0E0E0] font-semibold mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[#888] text-sm leading-6">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#E0E0E0] mb-2">
            Contact Us
          </h2>
          <p className="text-[#555] text-sm mb-8">
            Did not find your answer? Email our support team directly.
          </p>
          <ContactSupport />
        </section>

        {/* Footer */}
        <hr className="border-[rgba(0,255,65,0.1)]" />
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#444]">
          <p>&copy; {new Date().getFullYear()} AI Terminal.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-[#00FF41] transition-colors">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-[#00FF41] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#00FF41] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
