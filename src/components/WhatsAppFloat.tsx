"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
    return (
        <a
            href="https://wa.me/917041530375?text=Hi%20MystiQ%2C%20I%20would%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white 
                 px-5 py-3.5 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 
                 transition-all duration-300 group"
        >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:inline">WhatsApp Us</span>
        </a>
    );
}
