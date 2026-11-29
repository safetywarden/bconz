import { JsonLd } from "@/components/seo/JsonLd";
import { ProductPage } from "@/components/platform/ProductPage";
import { productBySlug } from "@/content/platform";
import { createMetadata } from "@/lib/metadata";
import { getPageSeo } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/lib/seo/json-ld";

const path = "/platform/readi" as const;
const product = productBySlug("readi");

export const metadata = createMetadata(getPageSeo(path));

export default function Page() {
  return (
    <>
      <JsonLd id="ld-readi-page" data={webPageJsonLd(path)} />
      <JsonLd id="ld-readi-breadcrumb" data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Platform", path: "/platform" }, { name: product.name, path }])} />
      <JsonLd id="ld-readi-service" data={serviceJsonLd(path, `${product.name} — ${product.full}`,
        "Healthcare data readiness assessment", "Hospitals, laboratories and healthcare data partners")} />
      <JsonLd id="ld-readi-faq" data={faqJsonLd(product.faqs)} />
      <ProductPage product={product} />
    </>
  );
}
