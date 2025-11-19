export default function TermsPage() {
  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="prose max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-3">Agreement to Terms</h2>
            <p>
              By accessing and using Aurora Market, you agree to be bound by these Terms of Service and all
              applicable laws and regulations. If you do not agree with any of these terms, you are prohibited
              from using this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials on Aurora Market's website
              for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Product Information</h2>
            <p>
              We strive to provide accurate product information. However, we do not warrant that product
              descriptions, pricing, or other content is accurate, complete, reliable, current, or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Orders and Pricing</h2>
            <p className="mb-3">All orders are subject to:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Product availability</li>
              <li>Acceptance of your order by Aurora Market</li>
              <li>Verification of payment information</li>
            </ul>
            <p className="mt-3">
              We reserve the right to refuse or cancel any order for any reason, including but not limited to
              product availability, errors in pricing or product information, or suspected fraud.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Shipping and Delivery</h2>
            <p>
              Shipping times are estimates and are not guaranteed. Aurora Market is not responsible for delays
              caused by shipping carriers or other factors beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Returns and Refunds</h2>
            <p>
              Please refer to our Returns Policy for information about returns, exchanges, and refunds.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Limitation of Liability</h2>
            <p>
              Aurora Market shall not be liable for any indirect, incidental, special, consequential, or punitive
              damages resulting from your use of or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the United States,
              without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Contact Information</h2>
            <p>
              Questions about the Terms of Service should be sent to us at legal@auroramarket.com
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
