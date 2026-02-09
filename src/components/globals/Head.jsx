import { Helmet } from "react-helmet";

const Head = ({
  title = "ResearchHub",
  description = "ResearchHub helps researchers discover, organize, and collaborate on research faster."
}) => {
  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content="https://researcherhub.com" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />

      {/* Theme */}
      <meta name="theme-color" content="#0f172a" />
    </Helmet>
  );
};

export default Head;
