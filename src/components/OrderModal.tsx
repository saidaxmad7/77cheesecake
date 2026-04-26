"use client";

import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import {
    X, MapPin, User, Phone, Search, ChevronRight, ShoppingBag,
    Loader2, CheckCircle2, LocateFixed, Map, CreditCard,
    AlertTriangle, ArrowLeft, Copy, Check
} from "lucide-react";

const MapPicker = lazy(() => import("../components/Mappicker"));

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    total: number;
}

interface Suggestion {
    display_name: string;
    lat: string;
    lon: string;
    address?: {
        road?: string;
        suburb?: string;
        city?: string;
        town?: string;
        village?: string;
        state?: string;
        county?: string;
    };
}

type Step = "info" | "payment" | "done";

const TASHKENT: [number, number] = [41.2995, 69.2401];
const CARD_NUMBER = "8600 1234 5678 9012";
const CARD_HOLDER = "CHEESECAKE77 UZ";

function isTashkent(addr: Suggestion["address"], displayName: string): boolean {
    const tashkentKeywords = ["toshkent", "tashkent", "ташкент", "тошкент"];
    const combined = [
        addr?.city, addr?.town, addr?.village, addr?.county, addr?.state, displayName
    ].filter(Boolean).join(" ").toLowerCase();
    return tashkentKeywords.some(k => combined.includes(k));
}

export default function OrderModal({ isOpen, onClose, total }: OrderModalProps) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("+998 ");
    const [location, setLocation] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [locating, setLocating] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; phone?: string; location?: string }>({});
    const [searchLoading, setSearchLoading] = useState(false);
    const [coords, setCoords] = useState<[number, number]>(TASHKENT);
    const [mapVisible, setMapVisible] = useState(false);
    const [hasLocated, setHasLocated] = useState(false);
    const [notTashkent, setNotTashkent] = useState(false);
    const [step, setStep] = useState<Step>("info");
    const [copied, setCopied] = useState(false);
    const [mapKey, setMapKey] = useState(0);

    const suggestionsRef = useRef<HTMLDivElement>(null);
    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    const resetAll = useCallback(() => {
        setName("");
        setPhone("+998 ");
        setLocation("");
        setLocationQuery("");
        setSuggestions([]);
        setShowSuggestions(false);
        setErrors({});
        setCoords(TASHKENT);
        setMapVisible(false);
        setHasLocated(false);
        setNotTashkent(false);
        setStep("info");
        setCopied(false);
        setMapKey(k => k + 1);
    }, []);

    useEffect(() => {
        if (!isOpen) {
            const t = setTimeout(resetAll, 400);
            return () => clearTimeout(t);
        }
    }, [isOpen, resetAll]);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node))
                setShowSuggestions(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    const searchLocation = useCallback((query: string) => {
        if (searchTimeout.current) clearTimeout(searchTimeout.current);
        if (!query.trim() || query.length < 3) {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }
        setSearchLoading(true);
        searchTimeout.current = setTimeout(async () => {
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + " Uzbekistan")}&format=json&addressdetails=1&limit=5&countrycodes=uz`,
                    { headers: { "Accept-Language": "uz,ru;q=0.9" } }
                );
                const data: Suggestion[] = await res.json();
                setSuggestions(data);
                setShowSuggestions(data.length > 0);
            } catch {
                setSuggestions([]);
            } finally {
                setSearchLoading(false);
            }
        }, 400);
    }, []);

    const applyLocation = (label: string, lat: number, lon: number, addr?: Suggestion["address"], displayName = "") => {
        setLocation(label);
        setLocationQuery(label);
        setCoords([lat, lon]);
        setHasLocated(true);
        setMapVisible(true);
        const tashkent = isTashkent(addr, displayName || label);
        setNotTashkent(!tashkent);
        if (errors.location) setErrors(p => ({ ...p, location: undefined }));
    };

    const handleLocationInput = (val: string) => {
        setLocationQuery(val);
        setLocation(val);
        setNotTashkent(false);
        searchLocation(val);
        if (errors.location) setErrors(p => ({ ...p, location: undefined }));
    };

    const handleSelectSuggestion = (s: Suggestion) => {
        const addr = s.address || {};
        const parts = [addr.road, addr.suburb, addr.city || addr.town || addr.village].filter(Boolean);
        const label = parts.length > 0 ? parts.join(", ") : s.display_name.split(",").slice(0, 3).join(", ").trim();
        applyLocation(label, parseFloat(s.lat), parseFloat(s.lon), addr, s.display_name);
        setSuggestions([]);
        setShowSuggestions(false);
    };

    const handleAutoLocate = () => {
        if (!navigator.geolocation) return;
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                const { latitude: lat, longitude: lon } = pos.coords;
                try {
                    const res = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`,
                        { headers: { "Accept-Language": "uz,ru;q=0.9" } }
                    );
                    const data = await res.json();
                    const addr = data.address || {};
                    const parts = [addr.road, addr.suburb, addr.city || addr.town || addr.village].filter(Boolean);
                    const label = parts.length > 0
                        ? parts.join(", ")
                        : data.display_name?.split(",").slice(0, 3).join(", ").trim() || `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
                    applyLocation(label, lat, lon, addr, data.display_name || "");
                } catch {
                    applyLocation(`${lat.toFixed(5)}, ${lon.toFixed(5)}`, lat, lon);
                } finally {
                    setLocating(false);
                }
            },
            () => setLocating(false),
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const handleMapLocationChange = async (lat: number, lon: number, label: string) => {
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`,
                { headers: { "Accept-Language": "uz,ru;q=0.9" } }
            );
            const data = await res.json();
            applyLocation(label, lat, lon, data.address || {}, data.display_name || "");
        } catch {
            applyLocation(label, lat, lon);
        }
    };

    const formatPhone = (val: string) => {
        const digits = val.replace(/\D/g, "");
        const local = digits.startsWith("998") ? digits.slice(3) : digits;
        let result = "+998 ";
        if (local.length > 0) result += local.slice(0, 2);
        if (local.length > 2) result += " " + local.slice(2, 5);
        if (local.length > 5) result += " " + local.slice(5, 7);
        if (local.length > 7) result += " " + local.slice(7, 9);
        return result;
    };

    const handlePhoneChange = (val: string) => {
        if (!val.startsWith("+998")) { setPhone("+998 "); return; }
        setPhone(formatPhone(val));
        if (errors.phone) setErrors(p => ({ ...p, phone: undefined }));
    };

    const validate = () => {
        const e: typeof errors = {};
        if (!name.trim() || name.trim().length < 2) e.name = "Ismingizni kiriting";
        if (phone.replace(/\D/g, "").length !== 12) e.phone = "To'liq raqam kiriting";
        if (!location.trim()) e.location = "Manzilni kiriting";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleNextToPayment = () => {
        if (!validate()) return;
        if (notTashkent) return;
        setStep("payment");
    };

    const handleCopyCard = async () => {
        try {
            await navigator.clipboard.writeText(CARD_NUMBER.replace(/\s/g, ""));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const handlePaid = () => {
        const mapLink = `https://www.openstreetmap.org/?mlat=${coords[0]}&mlon=${coords[1]}#map=17/${coords[0]}/${coords[1]}`;
        const msg = encodeURIComponent(
            `🛍 Yangi buyurtma!\n\n👤 Ism: ${name}\n📞 Telefon: ${phone}\n📍 Manzil: ${location}\n🗺 Xarita: ${mapLink}\n💳 To'lov: ${total.toLocaleString()} so'm to'langan\n\n💰 Jami: ${total.toLocaleString()} so'm`
        );
        setStep("done");
        setTimeout(() => { window.open(`https://t.me/cheesecake77_uz?text=${msg}`, "_blank"); }, 800);
    };

    if (!isOpen) return null;

    const glass: React.CSSProperties = {
        background: "rgba(255,252,250,0.84)",
        backdropFilter: "blur(40px) saturate(1.8)",
        WebkitBackdropFilter: "blur(40px) saturate(1.8)",
        boxShadow: "0 8px 80px rgba(62,39,35,0.18), inset 0 1.5px 0 rgba(255,255,255,0.7)",
        border: "1.5px solid rgba(255,255,255,0.55)",
    };

    const inputStyle = (err: boolean): React.CSSProperties => ({
        background: err ? "rgba(153,53,86,0.07)" : "rgba(255,255,255,0.7)",
        border: `1.5px solid ${err ? "rgba(153,53,86,0.35)" : "rgba(62,39,35,0.1)"}`,
        backdropFilter: "blur(8px)",
    });

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", background: "rgba(0,0,0,0.38)" }}
            onClick={e => { if (e.target === overlayRef.current) onClose(); }}
        >
            <div
                className="relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden"
                style={{ ...glass, maxHeight: "92dvh", overflowY: "auto" }}
            >
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(135deg,rgba(255,255,255,0.55) 0%,rgba(255,250,248,0.18) 60%,rgba(153,53,86,0.06) 100%)",
                        borderRadius: "inherit",
                    }}
                />

                <div className="relative z-10">
                    <div className="flex items-center justify-between px-5 pt-5 pb-1 sm:px-6 sm:pt-6">
                        <div className="flex items-center gap-3">
                            {step === "payment" && (
                                <button
                                    onClick={() => setStep("info")}
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                                    style={{ background: "rgba(62,39,35,0.08)" }}
                                >
                                    <ArrowLeft size={15} className="text-[#3e2723]" />
                                </button>
                            )}
                            <div>
                                <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#4a5d23] mb-0.5">
                                    {step === "info" ? "Buyurtma" : step === "payment" ? "To'lov" : "Bajarildi"}
                                </p>
                                <h2 className="text-[#3e2723] font-serif text-xl sm:text-2xl font-bold leading-tight">
                                    {step === "info" && <>Ma'lumotlarni <span className="text-[#993556] italic">kiriting</span></>}
                                    {step === "payment" && <>Karta orqali <span className="text-[#993556] italic">to'lash</span></>}
                                    {step === "done" && <>Buyurtma <span className="text-[#4a5d23] italic">qabul qilindi</span></>}
                                </h2>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shrink-0"
                            style={{ background: "rgba(62,39,35,0.08)" }}
                        >
                            <X size={16} className="text-[#3e2723]" />
                        </button>
                    </div>

                    <div className="px-5 sm:px-6 pt-4 pb-2">
                        <div className="rounded-2xl px-4 py-3 flex items-center justify-between" style={{ background: "rgba(74,93,35,0.08)" }}>
                            <span className="text-[#3e2723]/60 text-sm">Jami summa</span>
                            <span className="text-[#4a5d23] font-bold text-lg">{total.toLocaleString()} so'm</span>
                        </div>
                    </div>

                    {step === "done" && (
                        <div className="px-5 sm:px-6 py-10 flex flex-col items-center gap-4 text-center">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(74,93,35,0.12)" }}>
                                <CheckCircle2 size={36} className="text-[#4a5d23]" />
                            </div>
                            <div>
                                <p className="text-[#3e2723] font-serif font-bold text-xl">Rahmat!</p>
                                <p className="text-[#3e2723]/50 text-sm mt-1">Telegram orqali tasdiqlash yuborildi</p>
                            </div>
                        </div>
                    )}

                    {step === "payment" && (
                        <div className="px-5 sm:px-6 pt-3 pb-5 sm:pb-6 flex flex-col gap-5">
                            <div
                                className="rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden"
                                style={{
                                    background: "linear-gradient(135deg,#3e2723 0%,#6d3c1f 50%,#993556 100%)",
                                    boxShadow: "0 8px 32px rgba(62,39,35,0.25)",
                                }}
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ background: "white", transform: "translate(30%,-30%)" }} />
                                <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full opacity-10" style={{ background: "white", transform: "translate(-30%,30%)" }} />
                                <div className="flex items-center justify-between relative z-10">
                                    <div className="flex gap-1">
                                        <div className="w-7 h-7 rounded-full opacity-90" style={{ background: "#e53935" }} />
                                        <div className="w-7 h-7 rounded-full opacity-90 -ml-3" style={{ background: "#ffb300" }} />
                                    </div>
                                    <span className="text-white/60 text-xs font-bold tracking-widest uppercase">Humo</span>
                                </div>
                                <div className="text-white font-mono text-lg sm:text-xl tracking-[0.15em] relative z-10 mt-1">
                                    {CARD_NUMBER}
                                </div>
                                <div className="flex items-center justify-between relative z-10">
                                    <div>
                                        <p className="text-white/40 text-[10px] uppercase tracking-widest">Karta egasi</p>
                                        <p className="text-white font-semibold text-sm">{CARD_HOLDER}</p>
                                    </div>
                                    <button
                                        onClick={handleCopyCard}
                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95"
                                        style={{ background: "rgba(255,255,255,0.18)", color: "white" }}
                                    >
                                        {copied ? <Check size={13} /> : <Copy size={13} />}
                                        {copied ? "Nusxalandi" : "Nusxalash"}
                                    </button>
                                </div>
                            </div>

                            <div
                                className="rounded-2xl p-4 flex flex-col gap-2"
                                style={{ background: "rgba(62,39,35,0.05)", border: "1.5px solid rgba(62,39,35,0.08)" }}
                            >
                                <p className="text-[#3e2723] font-semibold text-sm">To'lov qilish tartibi:</p>
                                {[
                                    "Yuqoridagi karta raqamini nusxalang",
                                    `Bank ilovasida ${total.toLocaleString()} so'm o'tkazing`,
                                    "«To'ladim» tugmasini bosing",
                                ].map((t, i) => (
                                    <div key={i} className="flex items-start gap-2.5">
                                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5" style={{ background: "#4a5d23" }}>
                                            {i + 1}
                                        </div>
                                        <p className="text-[#3e2723]/70 text-sm">{t}</p>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handlePaid}
                                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-sm uppercase tracking-wider text-white transition-all active:scale-[0.98]"
                                style={{
                                    background: "linear-gradient(135deg,#4a5d23,#3a4d18)",
                                    boxShadow: "0 4px 24px rgba(74,93,35,0.35)",
                                }}
                            >
                                <CheckCircle2 size={17} />
                                To'ladim — Buyurtmani yuborish
                            </button>

                            <p className="text-center text-[#3e2723]/35 text-xs">To'lovni tasdiqlash Telegram orqali amalga oshiriladi</p>
                        </div>
                    )}

                    {step === "info" && (
                        <div className="px-5 sm:px-6 pt-3 pb-5 sm:pb-6 flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#3e2723]/50 pl-1">Ism</label>
                                <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={inputStyle(!!errors.name)}>
                                    <User size={16} className="text-[#3e2723]/40 shrink-0" />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={e => { setName(e.target.value); if (errors.name) setErrors(p => ({ ...p, name: undefined })); }}
                                        placeholder="Ismingiz"
                                        className="flex-1 bg-transparent outline-none text-[#3e2723] placeholder:text-[#3e2723]/30 text-sm font-medium"
                                    />
                                </div>
                                {errors.name && <p className="text-[#993556] text-xs pl-1">{errors.name}</p>}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#3e2723]/50 pl-1">Telefon</label>
                                <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={inputStyle(!!errors.phone)}>
                                    <Phone size={16} className="text-[#3e2723]/40 shrink-0" />
                                    <input
                                        type="tel"
                                        inputMode="numeric"
                                        value={phone}
                                        onChange={e => handlePhoneChange(e.target.value)}
                                        placeholder="+998 90 123 45 67"
                                        className="flex-1 bg-transparent outline-none text-[#3e2723] placeholder:text-[#3e2723]/30 text-sm font-medium tracking-wide"
                                    />
                                </div>
                                {errors.phone && <p className="text-[#993556] text-xs pl-1">{errors.phone}</p>}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#3e2723]/50 pl-1">Manzil</label>

                                <div className="relative" ref={suggestionsRef}>
                                    <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={inputStyle(!!errors.location)}>
                                        <MapPin size={16} className="text-[#993556]/70 shrink-0" />
                                        <input
                                            type="text"
                                            value={locationQuery}
                                            onChange={e => handleLocationInput(e.target.value)}
                                            onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
                                            placeholder="Ko'cha, mahalla, shahar..."
                                            className="flex-1 bg-transparent outline-none text-[#3e2723] placeholder:text-[#3e2723]/30 text-sm font-medium"
                                        />
                                        {searchLoading
                                            ? <Loader2 size={15} className="text-[#4a5d23]/50 animate-spin shrink-0" />
                                            : <Search size={15} className="text-[#3e2723]/25 shrink-0" />
                                        }
                                    </div>

                                    {showSuggestions && suggestions.length > 0 && (
                                        <div
                                            className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden z-20"
                                            style={{
                                                background: "rgba(255,252,250,0.97)",
                                                backdropFilter: "blur(30px)",
                                                WebkitBackdropFilter: "blur(30px)",
                                                boxShadow: "0 8px 40px rgba(62,39,35,0.15)",
                                                border: "1.5px solid rgba(255,255,255,0.7)",
                                            }}
                                        >
                                            {suggestions.map((s, i) => {
                                                const addr = s.address || {};
                                                const main = addr.road || addr.suburb || s.display_name.split(",")[0];
                                                const sub = [addr.city || addr.town || addr.village, addr.state].filter(Boolean).join(", ");
                                                return (
                                                    <button
                                                        key={i}
                                                        onClick={() => handleSelectSuggestion(s)}
                                                        className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all hover:bg-[#4a5d23]/5 active:bg-[#4a5d23]/10"
                                                        style={{ borderBottom: i < suggestions.length - 1 ? "1px solid rgba(62,39,35,0.06)" : "none" }}
                                                    >
                                                        <MapPin size={14} className="text-[#993556]/60 shrink-0 mt-0.5" />
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-[#3e2723] text-sm font-semibold truncate">{main}</p>
                                                            {sub && <p className="text-[#3e2723]/45 text-xs truncate">{sub}</p>}
                                                        </div>
                                                        <ChevronRight size={13} className="text-[#3e2723]/25 shrink-0" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2 flex-wrap">
                                    <button
                                        onClick={handleAutoLocate}
                                        disabled={locating}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95 disabled:opacity-60"
                                        style={{ background: "rgba(74,93,35,0.09)", color: "#4a5d23" }}
                                    >
                                        {locating ? <Loader2 size={13} className="animate-spin" /> : <LocateFixed size={13} />}
                                        {locating ? "Aniqlanmoqda..." : "Avtomatik aniqlash"}
                                    </button>

                                    {hasLocated && (
                                        <button
                                            onClick={() => setMapVisible(v => !v)}
                                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95"
                                            style={{
                                                background: mapVisible ? "rgba(153,53,86,0.1)" : "rgba(62,39,35,0.07)",
                                                color: mapVisible ? "#993556" : "#3e2723",
                                            }}
                                        >
                                            <Map size={13} />
                                            {mapVisible ? "Xaritani yopish" : "Xaritada ko'rish"}
                                        </button>
                                    )}
                                </div>

                                {notTashkent && (
                                    <div
                                        className="flex items-start gap-3 px-4 py-3 rounded-2xl"
                                        style={{ background: "rgba(153,53,86,0.08)", border: "1.5px solid rgba(153,53,86,0.2)" }}
                                    >
                                        <AlertTriangle size={16} className="text-[#993556] shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-[#993556] font-semibold text-sm">Yetkazib berib bo'lmaydi</p>
                                            <p className="text-[#993556]/70 text-xs mt-0.5">
                                                Sizning shahringizga yetkazib berish hozircha mavjud emas. Biz faqat <strong>Toshkent</strong> bo'ylab yetkazib beramiz.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {mapVisible && (
                                    <div
                                        className="rounded-2xl overflow-hidden mt-0.5"
                                        style={{ height: 220, border: "1.5px solid rgba(62,39,35,0.1)", boxShadow: "0 4px 20px rgba(62,39,35,0.1)" }}
                                    >
                                        <Suspense fallback={
                                            <div className="w-full h-full flex items-center justify-center" style={{ background: "rgba(74,93,35,0.05)" }}>
                                                <Loader2 size={24} className="text-[#4a5d23]/40 animate-spin" />
                                            </div>
                                        }>
                                            <MapPicker key={mapKey} center={coords} onLocationChange={handleMapLocationChange} />
                                        </Suspense>
                                    </div>
                                )}

                                {hasLocated && location && !notTashkent && (
                                    <div
                                        className="flex items-start gap-2 px-3 py-2 rounded-xl"
                                        style={{ background: "rgba(74,93,35,0.07)" }}
                                    >
                                        <MapPin size={13} className="text-[#993556] mt-0.5 shrink-0" />
                                        <p className="text-[#3e2723] text-xs leading-relaxed">{location}</p>
                                    </div>
                                )}

                                {errors.location && <p className="text-[#993556] text-xs pl-1">{errors.location}</p>}
                            </div>

                            <button
                                onClick={handleNextToPayment}
                                disabled={notTashkent}
                                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-sm uppercase tracking-wider text-white transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                                style={{
                                    background: "linear-gradient(135deg,#4a5d23,#3a4d18)",
                                    boxShadow: notTashkent ? "none" : "0 4px 24px rgba(74,93,35,0.35)",
                                }}
                            >
                                <CreditCard size={17} />
                                To'lovga o'tish
                            </button>

                            <p className="text-center text-[#3e2723]/35 text-xs">Keyingi bosqichda karta orqali to'laysiz</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}