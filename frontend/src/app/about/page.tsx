export default function AboutPage() {
  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Aurora Market</h1>

        <div className="prose max-w-none">
          <p className="text-lg text-muted-foreground mb-6">
            Welcome to Aurora Market, your premier destination for modern electronics and lifestyle products.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Story</h2>
          <p className="mb-4">
            Founded with a passion for bringing quality products to customers worldwide, Aurora Market has grown
            from a small startup to a trusted e-commerce platform. We carefully curate our product selection to
            ensure only the best items make it to our catalog.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
          <p className="mb-4">
            We believe in providing our customers with:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>High-quality products at competitive prices</li>
            <li>Exceptional customer service</li>
            <li>Fast and reliable shipping</li>
            <li>A seamless shopping experience</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Why Choose Us</h2>
          <p className="mb-4">
            At Aurora Market, we're committed to your satisfaction. Every product in our catalog has been
            carefully selected to meet our high standards of quality and value. Our team works tirelessly to
            ensure your shopping experience is smooth, secure, and enjoyable.
          </p>

          <p className="mt-8">
            Thank you for choosing Aurora Market. We look forward to serving you!
          </p>
        </div>
      </div>
    </div>
  )
}
