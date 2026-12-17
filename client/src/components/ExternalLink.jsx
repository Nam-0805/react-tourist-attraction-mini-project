/**
 * A link that always opens in a new browser tab.
 * `rel="noopener noreferrer"` stops the new page from controlling this one.
 */
function ExternalLink({ href, className = "", children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

export default ExternalLink;
