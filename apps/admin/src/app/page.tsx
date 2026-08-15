import { HealthStatus } from './HealthStatus';

/**
 * Milestone 0 placeholder shell. Staff SSO/OIDC + MFA, RBAC and the CMS
 * review workflow (master prompt #6, #16) are not implemented yet — this
 * page only proves the admin app builds, deploys and can reach the API's
 * health endpoint. Do not treat any control shown here as functional.
 */
export default function AdminHomePage(): React.ReactElement {
  return (
    <main style={{ maxWidth: 640, margin: '4rem auto', padding: '0 1.5rem' }}>
      <h1>CyberSafe Lebanon — Admin</h1>
      <p>
        This console will host content review, publication workflows and threat-source
        administration once staff SSO/RBAC ships (see <code>ARCHITECTURE.md</code>).
      </p>
      <HealthStatus />
    </main>
  );
}
