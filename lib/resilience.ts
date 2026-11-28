/**
 * Production-Style Resilience & Fallback Architecture
 * 
 * Includes:
 * 1. Independent Circuit Breakers per provider
 * 2. Specialized Error Classification (400, 402, 403, 429, 500/502/503, Timeout)
 * 3. Sanitized Structured Logging (zero API key / private audio leak)
 * 4. Request Deduplication to prevent double-billing on paid APIs
 * 5. Independent System Health Registry
 */

export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export interface CircuitBreakerConfig {
  serviceName: string;
  failureThreshold?: number; // default 3
  cooldownMs?: number; // default 30s
  authCooldownMs?: number; // default 10m for 402/403
}

export class CircuitBreaker {
  public serviceName: string;
  private state: CircuitState = 'CLOSED';
  private failureCount: number = 0;
  private threshold: number;
  private cooldownMs: number;
  private authCooldownMs: number;
  private lastFailureTime: number = 0;
  private tripReason: string | null = null;

  constructor(config: CircuitBreakerConfig) {
    this.serviceName = config.serviceName;
    this.threshold = config.failureThreshold || 3;
    this.cooldownMs = config.cooldownMs || 30000; // 30s
    this.authCooldownMs = config.authCooldownMs || 600000; // 10 minutes
  }

  public canExecute(): boolean {
    if (this.state === 'CLOSED') return true;

    const now = Date.now();
    const effectiveCooldown =
      this.tripReason?.includes('402') || this.tripReason?.includes('403')
        ? this.authCooldownMs
        : this.cooldownMs;

    if (now - this.lastFailureTime > effectiveCooldown) {
      this.state = 'HALF_OPEN';
      return true; // Probe attempt
    }

    return false;
  }

  public recordSuccess(): void {
    this.failureCount = 0;
    this.state = 'CLOSED';
    this.tripReason = null;
  }

  public recordFailure(statusCode?: number, message?: string): void {
    this.failureCount++;
    this.lastFailureTime = Date.now();

    // Immediate Circuit Trip for non-retryable account errors (402 No Credits, 403 Forbidden)
    if (statusCode === 402) {
      this.state = 'OPEN';
      this.tripReason = `HTTP 402 Insufficient Credits: ${message || 'Account quota exhausted'}`;
      return;
    }

    if (statusCode === 403) {
      this.state = 'OPEN';
      this.tripReason = `HTTP 403 Authentication/Forbidden: ${message || 'Invalid or unauthorized API key'}`;
      return;
    }

    if (this.failureCount >= this.threshold || this.state === 'HALF_OPEN') {
      this.state = 'OPEN';
      this.tripReason = `Tripped after ${this.failureCount} failures. Last error (${statusCode || 'timeout'}): ${message || 'Service failure'}`;
    }
  }

  public getState(): CircuitState {
    return this.state;
  }

  public getTripReason(): string | null {
    return this.tripReason;
  }

  public reset(): void {
    this.failureCount = 0;
    this.state = 'CLOSED';
    this.tripReason = null;
  }
}

// Global Circuit Registry
class CircuitRegistry {
  private circuits = new Map<string, CircuitBreaker>();

  public get(serviceName: string, config?: Partial<CircuitBreakerConfig>): CircuitBreaker {
    if (!this.circuits.has(serviceName)) {
      this.circuits.set(
        serviceName,
        new CircuitBreaker({ serviceName, ...config })
      );
    }
    return this.circuits.get(serviceName)!;
  }

  public getAll(): Record<string, { state: CircuitState; tripReason: string | null }> {
    const result: Record<string, { state: CircuitState; tripReason: string | null }> = {};
    this.circuits.forEach((breaker, name) => {
      result[name] = {
        state: breaker.getState(),
        tripReason: breaker.getTripReason(),
      };
    });
    return result;
  }
}

export const circuitRegistry = new CircuitRegistry();

/**
 * Sanitized Structured Logger
 * Ensures zero secrets, API keys, or raw audio are written to logs.
 */
export function logOperation(params: {
  service: string;
  operation: string;
  status: 'SUCCESS' | 'FAILURE' | 'CIRCUIT_TRIPPED' | 'FALLBACK_ACTIVATED';
  statusCode?: number;
  latencyMs: number;
  requestId: string;
  message?: string;
}) {
  const sanitizedMsg = params.message
    ? params.message.replace(/([a-zA-Z0-9_-]{24,})/g, '***REDACTED***')
    : undefined;

  const logEntry = {
    timestamp: new Date().toISOString(),
    service: params.service,
    operation: params.operation,
    status: params.status,
    statusCode: params.statusCode,
    latencyMs: Math.round(params.latencyMs),
    requestId: params.requestId,
    details: sanitizedMsg,
  };

  if (params.status === 'SUCCESS') {
    console.log(`[RESILIENCE] [${logEntry.service}] [${logEntry.operation}] SUCCESS in ${logEntry.latencyMs}ms (req: ${logEntry.requestId})`);
  } else {
    console.warn(`[RESILIENCE] [${logEntry.service}] [${logEntry.operation}] ${logEntry.status} ${logEntry.statusCode || ''} (${logEntry.latencyMs}ms): ${logEntry.details || ''}`);
  }
}

/**
 * Request Deduplicator to prevent duplicate billing on paid APIs
 */
class RequestDeduplicator {
  private cache = new Map<string, { timestamp: number; data: any }>();
  private ttlMs = 5000; // 5 second deduplication window

  public get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > this.ttlMs) {
      this.cache.delete(key);
      return null;
    }
    return entry.data as T;
  }

  public set(key: string, data: any): void {
    this.cache.set(key, { timestamp: Date.now(), data });
  }
}

export const requestDeduplicator = new RequestDeduplicator();

/**
 * Exponential backoff with jitter for HTTP 429 & transient 5xx errors
 */
export async function waitExponentialBackoff(
  attempt: number,
  retryAfterHeader?: string | null,
  baseMs: number = 300,
  maxMs: number = 2000
): Promise<void> {
  if (retryAfterHeader) {
    const seconds = parseInt(retryAfterHeader, 10);
    if (!isNaN(seconds) && seconds > 0 && seconds <= 5) {
      await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
      return;
    }
  }

  const delay = Math.min(baseMs * Math.pow(2, attempt) + Math.random() * 150, maxMs);
  await new Promise((resolve) => setTimeout(resolve, delay));
}
