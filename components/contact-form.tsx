"use client";
import { useActionState } from "react";
import { ContactMessage } from "@/lib/action";
import clsx from "clsx";

const ContactForm = () => {
  const [state, formAction, isPending] = useActionState(ContactMessage, null);
  return (
    <div className="bg-white shadow-sm p-8 rounded-sm">
      {state?.message ? (
        <div className="bg-green-50 mb-4 p-4 rounded-lg text-gray-800 text-sm" role="alert">
          <div className="font-medium">{state.message}</div>
        </div>
      ) : null}
      <form action={formAction}>
        <div className="gap-7 grid md:grid-cols-2 mt-6">
          <div>
            <input type="text" name="name" className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light" placeholder="Name*" />
            <div aria-live="polite" aria-atomic="true">
              <p className="mt-2 text-red-500 text-sm">{state?.error?.name}</p>
            </div>
          </div>
          <div>
            <input type="email" name="email" className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light" placeholder="youremail@gmail.com*" />
            <div aria-live="polite" aria-atomic="true">
              <p className="mt-2 text-red-500 text-sm">{state?.error?.email}</p>
            </div>
          </div>
          <div className="md:col-span-2">
            <input type="text" name="subject" className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light" placeholder="Subject*" />
            <div aria-live="polite" aria-atomic="true">
              <p className="mt-2 text-red-500 text-sm">{state?.error?.subject}</p>
            </div>
          </div>
          <div className="md:col-span-2">
            <textarea name="message" rows={5} className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light" placeholder="Your Message*"></textarea>
            <div aria-live="polite" aria-atomic="true">
              <p className="mt-2 text-red-500 text-sm">{state?.error?.message}</p>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className={clsx("bg-orange-500 hover:bg-orange-500 px-10 py-4 rounded-sm w-full font-semibold text-white text-center cursor-pointer", {
            "opacity-50 cursor-progress animate-pulse": isPending,
          })}
          disabled={isPending}>
          {isPending ? "Loading..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
