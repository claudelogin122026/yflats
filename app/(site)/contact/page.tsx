import type { Metadata } from 'next';
import EnquiryForm from '@/components/EnquiryForm';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact us', description: 'Get in touch with yFlats, your local Wolverhampton estate agent.' };

export default function ContactPage() {
  return (
    <div className="container section with-sidebar">
      <div className="main-col stack" style={{ gap: 20 }}>
        <h1 style={{ fontSize: 'clamp(34px, 5vw, 52px)' }}>
          Get in <span className="highlight bg-pink">touch</span>
        </h1>
        <p style={{ fontSize: 18 }}>Questions about a property, selling, or property alerts? Send us a message and we&apos;ll reply within {site.responseTime}.</p>
        <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="box bg-yellow" style={{ padding: 20 }}>
            <div style={{ fontWeight: 700 }}>Call</div>
            <div>{site.phone}</div>
          </div>
          <div className="box bg-blue" style={{ padding: 20 }}>
            <div style={{ fontWeight: 700 }}>Email</div>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="box bg-green" style={{ padding: 20 }}>
            <div style={{ fontWeight: 700 }}>Visit</div>
            <div>{site.address}</div>
          </div>
        </div>
      </div>
      <div className="box sidebar" style={{ padding: 24, maxWidth: 440, flexBasis: 380 }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Send a message</h2>
        <EnquiryForm
          kind="contact"
          submitLabel="Send message"
          fields={[
            { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
            { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
            { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
            { name: 'topic', label: 'Topic', type: 'select', options: ['Buying', 'Selling', 'Property alerts', 'Something else'] },
            { name: 'message', label: 'Message', type: 'textarea', required: true },
          ]}
        />
      </div>
    </div>
  );
}
