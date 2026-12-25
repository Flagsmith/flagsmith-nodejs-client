import { createHash } from 'crypto';
import { Fetch, FlagsmithTraitValue, TraitConfig } from './types.js';
import { Dispatcher } from 'undici-types';
import { SDK_VERSION } from './version.js';

type Traits = { [key: string]: TraitConfig | FlagsmithTraitValue };

const FLAGSMITH_USER_AGENT = 'flagsmith-nodejs-sdk';
const FLAGSMITH_UNKNOWN_VERSION = 'unknown';

export function isTraitConfig(
    traitValue: TraitConfig | FlagsmithTraitValue
): traitValue is TraitConfig {
    return !!traitValue && typeof traitValue == 'object' && traitValue.value !== undefined;
}

export function generateIdentitiesData(identifier: string, traits: Traits, transient: boolean) {
    const traitsGenerated = Object.entries(traits).map(([key, value]) => {
        if (isTraitConfig(value)) {
            return {
                trait_key: key,
                trait_value: value?.value,
                transient: value?.transient
            };
        } else {
            return {
                trait_key: key,
                trait_value: value
            };
        }
    });
    if (transient) {
        return {
            identifier: identifier,
            traits: traitsGenerated,
            transient: true
        };
    }
    return {
        identifier: identifier,
        traits: traitsGenerated
    };
}

/**
 * Unwrap any {@link TraitConfig} in a trait map to a flat map of trait values.
 *
 * @param traits The traits to resolve, in either supported format.
 * @returns `null` if no traits were given, so that the value can be sent as-is to the events API.
 */
export function resolveTraitValues(traits?: Traits): { [key: string]: FlagsmithTraitValue } | null {
    if (!traits) {
        return null;
    }
    const resolved: { [key: string]: FlagsmithTraitValue } = {};
    for (const [key, value] of Object.entries(traits)) {
        resolved[key] = isTraitConfig(value) ? value.value : value;
    }
    return Object.keys(resolved).length ? resolved : null;
}

export function generateIdentityCacheKey(identifier: string, traits?: Traits): string {
    if (!traits || Object.keys(traits).length === 0) {
        return `flags-${identifier}`;
    }

    const normalized: [string, FlagsmithTraitValue][] = [];
    for (const key of Object.keys(traits).sort()) {
        const raw = traits[key];
        const value = isTraitConfig(raw) ? raw.value : raw;
        if (value === undefined) continue;
        normalized.push([key, value]);
    }

    if (normalized.length === 0) {
        return `flags-${identifier}`;
    }

    const serialized = JSON.stringify(normalized);
    const hash = createHash('sha256').update(serialized).digest('hex').substring(0, 16);
    return `flags-${identifier}-${hash}`;
}

export const delay = (ms: number) =>
    new Promise(resolve => setTimeout(() => resolve(undefined), ms));

/** Statuses meaning the request may succeed if sent again, so it is retried. **/
export const RETRYABLE_STATUSES = [408, 429, 500, 502, 503, 504];

/**
 * Fetch a URL, retrying it after a network error, a timeout or a {@link RETRYABLE_STATUSES} status.
 * Once the retries run out, the last error is thrown, or the last response returned.
 */
export const retryFetch = (
    url: string,
    // built-in RequestInit type doesn't have dispatcher/agent
    fetchOptions: RequestInit & { dispatcher?: Dispatcher },
    retries: number = 3,
    timeoutMs: number = 10, // set an overall timeout for this function
    retryDelayMs: number = 1000,
    customFetch: Fetch
): Promise<Response> => {
    const retryWrapper = async (n: number): Promise<Response> => {
        let response: Response;
        try {
            response = await customFetch(url, {
                ...fetchOptions,
                signal: AbortSignal.timeout(timeoutMs)
            });
        } catch (e) {
            if (n > 0) {
                await delay(retryDelayMs);
                return await retryWrapper(n - 1);
            } else {
                throw e;
            }
        }
        if (n > 0 && RETRYABLE_STATUSES.includes(response.status)) {
            await response.body?.cancel?.().catch(() => undefined);
            await delay(retryDelayMs);
            return await retryWrapper(n - 1);
        }
        return response;
    };
    return retryWrapper(retries);
};

/**
 * A deferred promise can be resolved or rejected outside its creation scope.
 *
 * @template T The type of the value that the deferred promise will resolve to.
 *
 * @example
 * const deferred = new Deferred<string>()
 *
 * // Pass the promise somewhere
 * performAsyncOperation(deferred.promise)
 *
 * // Resolve it when ready from anywhere
 * deferred.resolve("Operation completed")
 * deferred.failed("Error")
 */
export class Deferred<T> {
    public readonly promise: Promise<T>;
    private resolvePromise!: (value: T | PromiseLike<T>) => void;
    private rejectPromise!: (reason?: unknown) => void;

    constructor(initial?: T) {
        this.promise = new Promise<T>((resolve, reject) => {
            this.resolvePromise = resolve;
            this.rejectPromise = reject;
        });
    }

    public resolve(value: T | PromiseLike<T>): void {
        this.resolvePromise(value);
    }

    public reject(reason?: unknown): void {
        this.rejectPromise(reason);
    }
}

export function getUserAgent(): string {
    const version =
        typeof SDK_VERSION === 'string' && SDK_VERSION ? SDK_VERSION : FLAGSMITH_UNKNOWN_VERSION;
    return `${FLAGSMITH_USER_AGENT}/${version}`;
}
