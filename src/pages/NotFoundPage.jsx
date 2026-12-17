import SEO from '../components/seo/SEO';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The requested page on JSHub could not be found."
        path="/404"
        noindex
      />
      <section className="py-24 sm:py-32">
        <Container className="text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            404 Error
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-ink">
            Page not found
          </h1>
          <p className="text-ink-muted max-w-md mx-auto">
            The page you’re looking for doesn’t exist or may have been moved.
          </p>
          <div className="pt-2">
            <Button to="/" variant="primary">
              Back to Home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
