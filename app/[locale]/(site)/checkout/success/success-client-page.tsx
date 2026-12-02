"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";

export default function CheckoutSuccessPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutSuccessPage");
  const { lastBooking } = useCartStore();

  const handleWhatsAppClick = () => {
    if (!lastBooking) return;
    const nl = "%0A";
    let message = `${t("messageIntro")}${nl}${nl}`;
    message += `*${t("messageLabelName")}:* ${lastBooking.firstName} ${lastBooking.lastName}${nl}`;
    message += `*${t("messageLabelEmail")}:* ${lastBooking.email}${nl}`;
    message += `*${t("messageLabelPhone")}:* ${lastBooking.phone}${nl}`;
    if (lastBooking.hotelName) message += `*${t("messageLabelHotel")}:* ${lastBooking.hotelName}${nl}`;
    if (lastBooking.roomNo) message += `*${t("messageLabelRoom")}:* ${lastBooking.roomNo}${nl}`;
    message += `${nl}*${t("messageTrips")}:*${nl}`;
    lastBooking.tripsBookings.forEach((trip) => {
      message += `*${t("messageTrip")}:* ${trip.title}${nl}`;
      message += `*${t("messageDate")}:* ${trip.leaveDate}${nl}`;
      message += `*${t("messageTravellers")}:* ${t("travelerCount", { adults: trip.noAdult, children: trip.noChild })}${nl}${nl}`;
    });
    message += `and my total price is €${lastBooking.totalPrice.toFixed(2)}. right?`;

    window.open(`https://wa.me/201093943595?text=${message}`, "_blank");
  };

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-4 py-20 text-center max-w-3xl mx-auto">
      <div className="relative h-48 w-48">
        <Image
          src="/succes.gif"
          alt={t("imageAlt")}
          fill
          unoptimized
          className="object-contain"
        />
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold text-[#111827]">
          {t("title")}
        </h1>
        <p className="text-[#6B7280]">
          {t("description")}
        </p>
      </div>

      {lastBooking && (
        <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm text-left">
          <h2 className="mb-4 text-xl font-bold text-[#003A5A]">{t("detailsTitle", { id: lastBooking.id })}</h2>
          
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">{t("name")}</p>
              <p className="font-medium">{lastBooking.firstName} {lastBooking.lastName}</p>
            </div>
            <div>
              <p className="text-gray-500">{t("email")}</p>
              <p className="font-medium">{lastBooking.email}</p>
            </div>
            <div>
              <p className="text-gray-500">{t("phone")}</p>
              <p className="font-medium">{lastBooking.phone}</p>
            </div>
            <div>
              <p className="text-gray-500">{t("nationality")}</p>
              <p className="font-medium">{lastBooking.nationality}</p>
            </div>
            {lastBooking.hotelName && (
              <div>
                <p className="text-gray-500">{t("hotelName")}</p>
                <p className="font-medium">{lastBooking.hotelName}</p>
              </div>
            )}
            {lastBooking.roomNo && (
              <div>
                <p className="text-gray-500">{t("roomNo")}</p>
                <p className="font-medium">{lastBooking.roomNo}</p>
              </div>
            )}
          </div>

          <h3 className="mb-3 text-lg font-semibold text-gray-800">{t("trips")}</h3>
          <div className="overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-3 py-2 font-medium">{t("tripName")}</th>
                  <th className="px-3 py-2 font-medium">{t("date")}</th>
                  <th className="px-3 py-2 font-medium text-center">{t("travellers")}</th>
                  <th className="px-3 py-2 font-medium text-right">{t("subtotal")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lastBooking.tripsBookings.map((trip) => (
                  <tr key={trip.id}>
                    <td className="px-3 py-3 font-medium text-gray-800">{trip.title}</td>
                    <td className="px-3 py-3 text-gray-600">{trip.leaveDate}</td>
                    <td className="px-3 py-3 text-center text-gray-600">
                      {t("travelerCount", { adults: trip.noAdult, children: trip.noChild })}
                    </td>
                    <td className="px-3 py-3 text-right font-medium text-[#003A5A]">
                      €{trip.subTotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 border-t border-gray-100 pt-4 flex justify-between items-center">
            <span className="font-bold text-gray-800">{t("totalPrice")}</span>
            <span className="text-xl font-bold text-green-600">€{lastBooking.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center gap-4 mt-4 w-full justify-center">
        {lastBooking && (
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#20bd5a] w-full sm:w-auto"
          >
            <MessageCircle size={20} />
            {t("messageUs")}
          </button>
        )}
      </div>
    </div>
  );
}
