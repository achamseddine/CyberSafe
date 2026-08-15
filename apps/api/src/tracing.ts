/**
 * OpenTelemetry bootstrap (master prompt #31). Must be imported before any other
 * module — including `@nestjs/core` — so auto-instrumentation can patch Node's
 * http/express/pg modules before they are required elsewhere. See main.ts.
 *
 * OTEL_EXPORTER_OTLP_ENDPOINT is unset by default in local dev; the SDK then
 * simply has no exporter destination and spans are dropped rather than sent
 * anywhere, so this is safe to load unconditionally.
 */
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions';

const otlpEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
const serviceName = process.env.OTEL_SERVICE_NAME ?? 'cybersafe-api';

const sdk = new NodeSDK({
  resource: new Resource({ [ATTR_SERVICE_NAME]: serviceName }),
  traceExporter: otlpEndpoint
    ? new OTLPTraceExporter({ url: `${otlpEndpoint}/v1/traces` })
    : undefined,
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();

process.on('SIGTERM', () => {
  sdk.shutdown().finally(() => process.exit(0));
});
