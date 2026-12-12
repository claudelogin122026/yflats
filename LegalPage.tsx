export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: { heading: string; body: string }[] }) {
  return (
    <div className="container section">
      <div className="prose">
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 46px)' }}>{title}</h1>
        <p className="notice" style={{ margin: '16px 0 8px' }}>
          Draft template. Have this page checked by a solicitor or your redress scheme before launch.
        </p>
        <p style={{ fontSize: 17 }}>{intro}</p>
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
