import { Metadata } from "next";
import HeaderSection from "@/components/header-section";
import { IoMailOutline, IoCallOutline, IoLocationOutline } from "react-icons/io5";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
};
const ContactPage = () => {
  return (
    <div>
      <HeaderSection title="Contact Us" subTitle="Lorem ipsum dolor sit amet." />
      <div className="mx-auto px-4 py-20 max-w-screen-xl">
        <div className="gap-8 grid md:grid-cols-2">
          <div>
            <h1 className="mb-3 text-gray-500 text-lg">Contact Us</h1>
            <h1 className="mb-4 font-semibold text-gray-900 text-5xl">Get In Touch Today</h1>
            <p className="py-5 text-gray-700">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dignissimos, ex id quaerat modi necessitatibus fugit!</p>
            <ul className="space-y-6 pt-8 list-item">
              <li className="flex gap-5">
                <div className="flex-none bg-gray-300 shadow-sm p-3 rounded-sm">
                  <IoMailOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-semibold text-lg">Email :</h4>
                  <p>email-us@example.com</p>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex-none bg-gray-300 shadow-sm p-3 rounded-sm">
                  <IoCallOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-semibold text-lg">Phone :</h4>
                  <p>+1 234 567 890, +1981 132 123 8124</p>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex-none bg-gray-300 shadow-sm p-3 rounded-sm">
                  <IoLocationOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-semibold text-lg">Address :</h4>
                  <p>Pasar Rebo, Jakarta Timur</p>
                </div>
              </li>
            </ul>
          </div>
          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
