'use client'

import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsOfServicePageProps {
  navigate: (path: string) => void;
}

export default function TermsOfServicePage({ navigate }: TermsOfServicePageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed w-full z-50 bg-white shadow-sm py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-serif text-2xl text-dark font-bold cursor-pointer" onClick={() => navigate('home')}>
            BelovedSong
          </div>
          
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2 text-dark hover:text-primary transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-sans">Back to Home</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="pt-24 pb-12 px-6 md:px-16 max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-8">Terms of Service</h1>
          
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">OVERVIEW</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            Welcome to BelovedSong! The terms "we", "us" and "our" refer to BelovedSong. BelovedSong operates this website, including all related information, content, features, tools, products and services in order to provide you, the customer, with a curated experience (the "Services").
          </p>

          <p className="text-medium leading-relaxed mb-6">
            The below terms and conditions, together with any policies referenced herein (these "Terms of Service" or "Terms") describe your rights and responsibilities when you use the Services.
          </p>

          <p className="text-medium leading-relaxed mb-12">
            Please read these Terms of Service carefully, as they include important information about your legal rights and cover areas such as warranty disclaimers and limitations of liability.
          </p>

          <p className="text-medium leading-relaxed mb-12">
            By visiting, interacting with or using our Services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these Terms of Service or Privacy Policy, you should not use or access our Services.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 1 - ACCESS AND ACCOUNT</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, and you have given us your consent to allow any of your minor dependents to use the Services on devices you own, purchase or manage.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            To use the Services, including accessing or browsing our website or purchasing any of the products or services we offer, you may be asked to provide certain information, such as your email address, billing, payment, and shipping information. You represent and warrant that all the information you provide in our website is correct, current and complete and that you have all rights necessary to provide this information.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            You are solely responsible for maintaining the security of your account credentials and for all of your account activity. You may not transfer, sell, assign, or license your account to any other person.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 2 - OUR PRODUCTS</h2>
          
          <p className="text-medium leading-relaxed mb-8">
            While we aim to create something deeply moving and meaningful, the final result may differ from what you initially imagined. As with any services, interpretations and emotional responses can vary. We do not warrant that the appearance, quality, or emotional impact of any products or services purchased by you will meet your expectations or be the same as depicted or rendered in our website. All descriptions of products are subject to change at any time without notice at our sole discretion. We reserve the right to discontinue any product at any time and may limit the quantities of any products that we offer to any person, geographic region or jurisdiction, on a case-by-case basis.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 3 - ORDERS</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            When you place an order, you are making an offer to purchase. BelovedSong reserves the right to accept or decline your order for any reason at its discretion. Your order is not accepted until BelovedSong confirms acceptance. We must receive and process your payment before your order is accepted. Please review your order carefully before submitting, as BelovedSong may be unable to accommodate cancellation requests after an order is accepted. In the event that we do not accept, make a change to, or cancel an order, we will attempt to notify you by contacting the e‑mail provided at the time the order was made.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            You represent and warrant that your purchases are for your own personal or household use and not for commercial resale or export.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 4 - PRICES AND BILLING</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            Prices, discounts and promotions are subject to change without notice. The price charged for a product or service will be the price in effect at the time the order is placed and will be set out in your order confirmation email. Unless otherwise expressly stated, posted prices do not include taxes, shipping, handling, customs or import charges.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            We may offer, from time to time, promotions on the Services that may affect pricing and that are governed by terms and conditions separate from these Terms. If there is a conflict between the terms for a promotion and these Terms, the promotion terms will govern.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            You agree to provide current, complete and accurate purchase, payment and account information for all purchases made at our website. You agree to promptly update your account and other information, including your email address, credit card numbers and expiration dates, so that we can complete your transactions and contact you as needed.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            You represent and warrant that (i) the credit card information you provide is true, correct, and complete, (ii) you are duly authorized to use such credit card for the purchase, (iii) charges incurred by you will be honored by your credit card company, and (iv) you will pay charges incurred by you at the posted prices, including shipping and handling charges and all applicable taxes, if any.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 5 - DELIVERY</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            We provide access to purchased services by making an access link available through the Services and may also send a courtesy notification to the email address you provide. It is your responsibility to ensure that the email address you provide is accurate and capable of receiving our messages. Delivery is complete when the access link is made available, whether or not you open the email, click the link, or play the services, and whether or not any email notification is received (including if the email address provided is incorrect or inaccessible, or messages are filtered or bounce). Upon delivery, responsibility for access, and the risk of loss or failure to access the product passes to you.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            This includes circumstances where you do not open the email, misplace it, or where delivery fails due to an incorrect or inaccessible email address provided by you. Please check your spam or junk folders if you do not see your delivery. Access links may be time-limited, changed, or disabled without notice. We do not promise ongoing hosting, archiving, backup, re-delivery, or continued availability. Delivery times are estimates only and are not guaranteed, and we are not responsible for delays or access issues caused by events outside our control or by your devices, software, internet service, or email settings.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 6 - INTELLECTUAL PROPERTY</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            Our Services, including but not limited to all trademarks, brands, text, displays, images, graphics, product reviews, video, and audio, and the design, selection, and arrangement thereof, are owned by BelovedSong, its affiliates or licensors and are protected by U.S. and foreign patent, copyright and other intellectual property laws.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            These Terms permit you to use the Services for your personal, non-commercial use only. You must not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on the Services without our prior written consent. Except as expressly provided herein, nothing in these Terms grants or shall be construed as granting a license or other rights to you under any patent, trademark, copyright, or other intellectual property of BelovedSong, or any third party. Unauthorized use of the Services may be a violation of federal and state intellectual property laws. All rights not expressly granted herein are reserved by BelovedSong.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            BelovedSong's names, logos, product and service names, designs, and slogans are trademarks of BelovedSong or its affiliates or licensors. You must not use such trademarks without the prior written permission of BelovedSong. All other names, logos, product and service names, designs, and slogans on the Services are the trademarks of their respective owners.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            Subject to applicable law and our Privacy Policy, you grant BelovedSong a perpetual, worldwide, non-exclusive, royalty-free, irrevocable (to the extent permitted by law), transferable, and sublicensable license to use, reproduce, modify, edit for length or clarity, publish, distribute, publicly perform and display, translate, and create derivative works from—including for marketing and promotional purposes—(a) materials you provide to us, whether through the Services or otherwise; (b) any outputs delivered to you; and (c) your communications with us, in any media now known or later developed, without further notice or compensation. You represent and warrant that you have all necessary rights and consents for any names, voices, likenesses, or personal data of others you provide, including minors, and that you are the parent or legal guardian of any minor whose information you provide or have verifiable parental consent; to the extent permitted by law, you waive any moral rights in such material.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 13 - TERMINATION</h2>
          
          <p className="text-medium leading-relaxed mb-8">
            We may terminate this agreement or your access to the Services (or any part thereof) in our sole discretion at any time without notice, and you will remain liable for all amounts due up to and including the date of termination.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            The following sections will continue to apply following any termination: Intellectual Property, Feedback, Termination, Disclaimer of Warranties, Limitation of Liability, Indemnification, Severability, Waiver; Entire Agreement, Assignment, Governing Law, Privacy Policy, and any other provisions that by their nature should survive termination.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 14 - DISCLAIMER OF WARRANTIES</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            The information presented on or through the Services is made available solely for general information purposes. We do not warrant the accuracy, completeness, or usefulness of this information. Any reliance you place on such information is strictly at your own risk. We disclaim all liability and responsibility arising from any reliance placed on such materials by you or any other visitor to the Services, or by anyone who may be informed of any of its contents. Features, files, and links may be unavailable, modified, or removed from time to time due to maintenance, updates, outages, third-party failures, or events beyond our control; we make no promise of continued availability of any particular feature, file, or link.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            EXCEPT AS EXPRESSLY STATED BY BelovedSong, THE SERVICES AND ALL PRODUCTS OFFERED THROUGH THE SERVICES ARE PROVIDED 'AS IS' AND 'AS AVAILABLE' FOR YOUR USE, WITHOUT ANY REPRESENTATION, WARRANTIES OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ALL IMPLIED WARRANTIES OR CONDITIONS OF MERCHANTABILITY, MERCHANTABLE QUALITY, FITNESS FOR A PARTICULAR PURPOSE, DURABILITY, TITLE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE, REPRESENT OR WARRANT THAT YOUR USE OF THE SERVICES WILL BE UNINTERRUPTED, TIMELY, SECURE OR ERROR-FREE. SOME JURISDICTIONS LIMIT OR DO NOT ALLOW THE DISCLAIMER OF IMPLIED OR OTHER WARRANTIES SO THE ABOVE DISCLAIMER MAY NOT APPLY TO YOU. THE SERVICES AND ANY CONTENT ARE FOR GENERAL INFORMATION ONLY AND ARE NOT A SUBSTITUTE FOR PROFESSIONAL ADVICE.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 15 - LIMITATION OF LIABILITY</h2>
          
          <p className="text-medium leading-relaxed mb-8">
            TO THE FULLEST EXTENT PROVIDED BY LAW, IN NO CASE SHALL BelovedSong, OUR PARTNERS, DIRECTORS, OFFICERS, EMPLOYEES, AFFILIATES, AGENTS, CONTRACTORS, SERVICE PROVIDERS OR LICENSORS, BE LIABLE FOR ANY INJURY, LOSS, CLAIM, OR ANY DIRECT, INDIRECT, INCIDENTAL, PUNITIVE, SPECIAL, OR CONSEQUENTIAL DAMAGES OF ANY KIND, INCLUDING, WITHOUT LIMITATION, LOST PROFITS, LOST REVENUE, LOST SAVINGS, LOSS OF DATA, REPLACEMENT COSTS, OR ANY SIMILAR DAMAGES, WHETHER BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY OR OTHERWISE, ARISING FROM YOUR USE OF ANY OF THE SERVICES OR ANY PRODUCTS PROCURED USING THE SERVICES, OR FOR ANY OTHER CLAIM RELATED IN ANY WAY TO YOUR USE OF THE SERVICES OR ANY PRODUCT, INCLUDING, BUT NOT LIMITED TO, ANY ERRORS OR OMISSIONS IN ANY CONTENT, OR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SERVICES OR ANY CONTENT (OR PRODUCT) POSTED, TRANSMITTED, OR OTHERWISE MADE AVAILABLE VIA THE SERVICES, EVEN IF ADVISED OF THEIR POSSIBILITY.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 23 - REFUNDS & CANCELLATIONS</h2>
          
          <p className="text-medium leading-relaxed mb-6">
            Because our products and services are custom and digital in nature, all sales are generally final once work has begun or delivery has occurred. Cancellation requests must be submitted promptly to michael.belovedsong@gmail.com, and may be approved or declined at our sole discretion based on the status of your order.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            Refunds are considered at our sole discretion. Add-ons, rush/priority delivery, and other upgrades are non-refundable once purchased.
          </p>

          <p className="text-medium leading-relaxed mb-6">
            If we are unable to deliver substantially as described in your order due to an error on our part, we may, at our option, re‑deliver the digital product or provide a refund. Any approved refund will be issued to the original payment method; processing times vary by provider. Payment processor fees, third‑party production, or fulfillment costs may be non‑refundable and may be deducted from any refund where permitted by law.
          </p>

          <p className="text-medium leading-relaxed mb-8">
            If you believe a charge is incorrect, contact us first at michael.belovedsong@gmail.com so we can help resolve it. Initiating a chargeback without contacting us may delay resolution; we reserve the right to dispute chargebacks and to suspend accounts associated with abusive or fraudulent disputes.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">SECTION 24 - CONTACT INFORMATION</h2>
          
          <p className="text-medium leading-relaxed mb-8">
            Our contact information is: <a href="mailto:michael.belovedsong@gmail.com" className="text-primary hover:underline">michael.belovedsong@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
