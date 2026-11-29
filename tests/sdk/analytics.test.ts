import { getUserAgent } from '../../sdk/utils.js';
import { fetch } from './fetchMock.js';
import { analyticsProcessor, apiKey, flagsmith } from './utils.js';
import { Dispatcher } from 'undici-types';

test('test_analytics_processor_track_feature_updates_analytics_data', () => {
    const aP = analyticsProcessor();
    aP.trackFeature('myFeature');
    expect(aP.analyticsData['myFeature']).toBe(1);

    aP.trackFeature('myFeature');
    expect(aP.analyticsData['myFeature']).toBe(2);
});

test('test_analytics_processor_flush_clears_analytics_data', async () => {
    const aP = analyticsProcessor();
    aP.trackFeature('myFeature');
    await aP.flush();
    expect(aP.analyticsData).toStrictEqual({});
});

test('test_analytics_processor_flush_post_request_data_match_ananlytics_data', async () => {
    const aP = analyticsProcessor();
    aP.trackFeature('myFeature1');
    aP.trackFeature('myFeature2');
    await aP.flush();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
        'http://testUrl/analytics/flags/',
        expect.objectContaining({
            body: '{"myFeature1":1,"myFeature2":1}',
            headers: {
                'Content-Type': 'application/json',
                'X-Environment-Key': 'test-key',
                'User-Agent': getUserAgent()
            },
            method: 'POST'
        })
    );
});

const customHeaders = {
    'X-Custom-Header': 'value',
    'x-environment-key': 'wrong-key',
    'content-type': 'text/plain',
    'user-agent': 'wrong-agent'
};

test.each<{ format: string; headers: HeadersInit }>([
    { format: 'record', headers: customHeaders },
    { format: 'Headers', headers: new Headers(customHeaders) },
    { format: 'tuples', headers: Object.entries(customHeaders) }
])('analytics uses the client transport and $format headers', async ({ headers }) => {
    const agent = {} as Dispatcher;
    const customFetch = vi.fn((url, options) => fetch(url.toString(), options));
    const client = flagsmith({
        enableAnalytics: true,
        fetch: customFetch,
        agent,
        customHeaders: headers
    });
    const flags = await client.getEnvironmentFlags();
    flags.getFlag('some_feature');

    await client['analyticsProcessor']!.flush();

    const request = customFetch.mock.calls.find(([url]) => url.includes('analytics/flags/'))?.[1];
    expect(request?.dispatcher).toBe(agent);
    const postedHeaders = new Headers(request?.headers);
    expect(postedHeaders.get('x-custom-header')).toBe('value');
    expect(postedHeaders.get('x-environment-key')).toBe(apiKey());
    expect(postedHeaders.get('content-type')).toBe('application/json');
    expect(postedHeaders.get('user-agent')).toBe(getUserAgent());
});

vi.useFakeTimers();
test('test_analytics_processor_flush_post_request_data_match_ananlytics_data_test', async () => {
    const aP = analyticsProcessor();
    aP.trackFeature('myFeature1');
    setTimeout(() => {
        aP.trackFeature('myFeature2');
        expect(fetch).toHaveBeenCalledTimes(1);
    }, 15000);
    vi.runOnlyPendingTimers();
});

test('test_analytics_processor_flush_early_exit_if_analytics_data_is_empty', async () => {
    const aP = analyticsProcessor();
    await aP.flush();
    expect(fetch).not.toHaveBeenCalled();
});

test('errors in fetch sending analytics data are swallowed', async () => {
    // Given
    // we mock the fetch function to throw and error to mimick a network failure
    fetch.mockRejectedValue('some error');

    // and create the processor and track a feature so there is some analytics data
    const processor = analyticsProcessor();
    processor.trackFeature('myFeature');

    // When
    // we flush the data to trigger the call to fetch
    await processor.flush();

    // Then
    // we expect that fetch was called but the exception was handled
    expect(fetch).toHaveBeenCalled();
});

test('analytics is only flushed once even if requested concurrently', async () => {
    const processor = analyticsProcessor();
    processor.trackFeature('myFeature');
    fetch.mockImplementation(() => {
        return new Promise((resolve, _) => {
            setTimeout(resolve, 1000);
        });
    });
    const flushes = Promise.all([processor.flush(), processor.flush()]);
    vi.runOnlyPendingTimers();
    await flushes;
    expect(fetch).toHaveBeenCalledTimes(1);
});
