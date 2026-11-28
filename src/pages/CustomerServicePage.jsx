import {
    ChevronDown,
    Mail,
    MapPin,
    Phone,
    Truck,
    RotateCcw,
    HelpCircle,
    MessageCircle,
    Store,
} from "lucide-react";
import HomeLayout from "../layouts/HomeLayout";

const CustomerServicePage = () => {
    const faqs = [
        {
            question: "How can I place an order?",
            answer:
                "Browse the products, add your desired items to the cart, and proceed to checkout to complete your order.",
        },
        {
            question: "How long does delivery take?",
            answer:
                "Delivery time depends on your location and the selected shipping option. You can check your order status from your account.",
        },
        {
            question: "Can I cancel my order?",
            answer:
                "Orders may be cancelled before they are processed for shipping. Contact our support team as soon as possible for assistance.",
        },
        {
            question: "How can I return a product?",
            answer:
                "Contact our support team with your order details and the reason for the return. Our team will guide you through the return process.",
        },
        {
            question: "What should I do if my order is damaged?",
            answer:
                "Contact us as soon as you receive the order and provide details about the issue. Photos may be requested to help process your concern.",
        },
    ];

    return (
        <HomeLayout>
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* About Us */}
                <section id="about" className="mb-12 scroll-mt-24">
                    <div className="bg-gray-50 border border-gray-300 rounded-md p-8 sm:p-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2.5 rounded-md bg-accent-50 text-accent-100">
                                <Store className="w-5 h-5" />
                            </div>

                            <p className="text-sm font-semibold text-accent-100 uppercase tracking-wide">
                                About Us
                            </p>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900">
                            About QuickCart
                        </h1>

                        <p className="text-neutral-500 mt-4 max-w-3xl leading-relaxed">
                            QuickCart is an online shopping platform designed to provide
                            customers with a simple, convenient, and reliable way to discover
                            and purchase products. We aim to make online shopping easier by
                            bringing products, secure transactions, and order management
                            together in one accessible platform.
                        </p>

                        <p className="text-neutral-500 mt-3 max-w-3xl leading-relaxed">
                            Our goal is to provide a straightforward shopping experience with
                            quality products, convenient ordering, dependable delivery, and
                            customer support whenever assistance is needed.
                        </p>
                    </div>
                </section>

                {/* Customer Service Header */}
                <section className="bg-gray-50 border border-gray-300 rounded-md p-8 sm:p-10">
                    <p className="text-sm font-semibold text-accent-100 uppercase tracking-wide">
                        Customer Service
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
                        How can we help?
                    </h1>

                    <p className="text-neutral-500 mt-3 max-w-2xl leading-relaxed">
                        Find information about contacting QuickCart, shipping,
                        returns, frequently asked questions, and getting help
                        with your order.
                    </p>
                </section>

                {/* Contact Us */}
                <section id="contact" className="mt-12 scroll-mt-24">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-md bg-accent-50 text-accent-100">
                            <MessageCircle className="w-5 h-5" />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-neutral-900">
                                Contact Us
                            </h2>

                            <p className="text-sm text-neutral-500">
                                Need assistance? Get in touch with our team.
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-300 rounded-md bg-white divide-y divide-gray-300">
                        <div className="flex items-center gap-4 p-5">
                            <Mail className="w-5 h-5 text-accent-100 shrink-0" />

                            <div>
                                <p className="text-sm font-medium text-neutral-900">
                                    Email
                                </p>

                                <p className="text-sm text-neutral-500 mt-1">
                                    support@quickcart.com
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5">
                            <Phone className="w-5 h-5 text-accent-100 shrink-0" />

                            <div>
                                <p className="text-sm font-medium text-neutral-900">
                                    Phone
                                </p>

                                <p className="text-sm text-neutral-500 mt-1">
                                    +63 900 000 0000
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5">
                            <MapPin className="w-5 h-5 text-accent-100 shrink-0" />

                            <div>
                                <p className="text-sm font-medium text-neutral-900">
                                    Customer Support
                                </p>

                                <p className="text-sm text-neutral-500 mt-1">
                                    Monday – Friday, 9:00 AM – 6:00 PM
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Shipping */}
                <section id="shipping" className="mt-12 scroll-mt-24">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-md bg-accent-50 text-accent-100">
                            <Truck className="w-5 h-5" />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-neutral-900">
                                Shipping Info
                            </h2>

                            <p className="text-sm text-neutral-500">
                                Information about delivery and orders.
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-300 rounded-md p-6 bg-white">
                        <div className="space-y-5">
                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Processing Time
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    Orders are prepared and processed after checkout.
                                    Processing time may vary depending on product
                                    availability.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Delivery
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    Delivery times depend on the destination and
                                    shipping method. Customers can monitor their
                                    order status through their account.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Order Tracking
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    Once an order has been shipped, available
                                    tracking information can be viewed through
                                    the order details.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Returns */}
                <section id="returns" className="mt-12 scroll-mt-24">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-md bg-accent-50 text-accent-100">
                            <RotateCcw className="w-5 h-5" />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-neutral-900">
                                Returns
                            </h2>

                            <p className="text-sm text-neutral-500">
                                Information about product returns and concerns.
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-300 rounded-md p-6 bg-white">
                        <div className="space-y-5">
                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Return Requests
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    If you received an incorrect, damaged, or
                                    defective product, contact our support team
                                    with your order information.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Product Condition
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    Products should be returned in their original
                                    condition and packaging whenever possible.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-medium text-neutral-900">
                                    Refunds
                                </h3>

                                <p className="text-sm text-neutral-500 mt-1 leading-relaxed">
                                    Approved returns may be eligible for a refund
                                    depending on the condition of the product and
                                    the reason for the return.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="mt-12 scroll-mt-24">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-md bg-accent-50 text-accent-100">
                            <HelpCircle className="w-5 h-5" />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-neutral-900">
                                FAQ
                            </h2>

                            <p className="text-sm text-neutral-500">
                                Answers to common QuickCart questions.
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-300 rounded-md bg-white divide-y divide-gray-300">
                        {faqs.map((faq, index) => (
                            <details key={index} className="group">
                                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none">
                                    <span className="text-sm font-medium text-neutral-900">
                                        {faq.question}
                                    </span>

                                    <ChevronDown className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-180 shrink-0" />
                                </summary>

                                <div className="px-5 pb-5">
                                    <p className="text-sm text-neutral-500 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

            </div>
        </HomeLayout>
    );
};

export default CustomerServicePage;